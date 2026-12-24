import type { Locator, Page } from "@playwright/test";

export type StarfieldPixelMetrics = {
  width: number;
  height: number;
  bright: number;
  colorful: number;
  gold: number;
  white: number;
  cool: number;
  roseViolet: number;
  starCool: number;
  starRoseViolet: number;
  horizontalBins: number[];
  components: number;
  pinpoint: number;
  far: number;
  near: number;
  fields: number;
  largest: number;
};

export type StarfieldPixelCapture = {
  base64: string;
  metrics: StarfieldPixelMetrics;
  /** Pixel indices of components over 180 pixels, for independent shape checks. */
  largeComponents: number[][];
};

/** Positive local contrast isolates visible facets on both dark and daylight
 * backdrops. A uniform bright sky cannot satisfy a star-density floor merely
 * by crossing an absolute RGB threshold. */
export async function measureStarfieldContrast(page: Page, base64: string) {
  return page.evaluate(async (capture) => {
    const image = new Image();
    image.src = `data:image/png;base64,${capture}`;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth; canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("Star contrast analysis requires a 2D context");
    context.drawImage(image, 0, 0);
    const { width, height } = canvas;
    const { data } = context.getImageData(0, 0, width, height);
    const intensity = new Uint8Array(width * height);
    const mask = new Uint8Array(width * height);
    const horizontalBins = [0, 0, 0, 0];
    for (let index = 0; index < intensity.length; index++) {
      intensity[index] = Math.max(data[index * 4], data[index * 4 + 1], data[index * 4 + 2]);
    }
    const neighbors = new Array<number>(8);
    let contrastedPixels = 0;
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      let sampled = 0;
      for (const dy of [-6, 0, 6]) for (const dx of [-6, 0, 6]) {
        if (!dx && !dy) continue;
        neighbors[sampled++] = intensity[Math.max(0, Math.min(height - 1, y + dy)) * width + Math.max(0, Math.min(width - 1, x + dx))];
      }
      neighbors.sort((left, right) => left - right);
      const index = y * width + x;
      if (intensity[index] >= 100 && intensity[index] - (neighbors[3] + neighbors[4]) * 0.5 >= 24) {
        mask[index] = 1;
        contrastedPixels++;
        horizontalBins[Math.min(3, Math.floor(x / width * 4))]++;
      }
    }
    const queue = new Uint32Array(width * height);
    let components = 0;
    for (let start = 0; start < mask.length; start++) {
      if (!mask[start]) continue;
      components++;
      let head = 0; let tail = 1;
      queue[0] = start; mask[start] = 0;
      while (head < tail) {
        const current = queue[head++];
        const x = current % width; const y = Math.floor(current / width);
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          if ((!dx && !dy) || x + dx < 0 || x + dx >= width || y + dy < 0 || y + dy >= height) continue;
          const neighbor = current + dy * width + dx;
          if (!mask[neighbor]) continue;
          mask[neighbor] = 0; queue[tail++] = neighbor;
        }
      }
    }
    return { width, height, components, contrastedPixels, horizontalBins };
  }, base64);
}

/** Captures and measures the presented WebGL pixels from one real PNG. */
export async function capturePresentedStarCanvas(page: Page, canvas: Locator): Promise<string> {
  // Element captures include overlapping higher-z-index siblings. Playwright's
  // temporary screenshot stylesheet is intentionally rejected by the app CSP,
  // so hide those panels through reversible DOM properties for one frame.
  const overlapping = page.locator(".battlefield-canvas > :not(canvas), .mission-panel, .force-panel, .plot-topline");
  // Hide whole compositing groups without removing them from the layout.
  // With inherited visibility, a glass descendant can still paint over the
  // left-hand star field for a frame while the rest of the panel is hidden.
  const previousOpacity = await overlapping.evaluateAll((elements) => elements.map((element) => {
    const htmlElement = element as HTMLElement;
    const value = htmlElement.style.getPropertyValue("opacity");
    const priority = htmlElement.style.getPropertyPriority("opacity");
    htmlElement.style.setProperty("opacity", "0", "important");
    return { value, priority };
  }));
  let capture: Buffer;
  try {
    // Backdrop-filtered HUD layers can retain their last compositor tile for
    // one presentation after becoming hidden. Wait through style invalidation
    // and the following paint so an element capture contains only the canvas.
    await page.evaluate(() => new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    }));
    capture = await canvas.screenshot();
  } finally {
    await overlapping.evaluateAll((elements, states) => elements.forEach((element, index) => {
      const htmlElement = element as HTMLElement;
      const state = states[index];
      if (!state?.value) htmlElement.style.removeProperty("opacity");
      else htmlElement.style.setProperty("opacity", state.value, state.priority);
    }), previousOpacity);
  }
  return capture.toString("base64");
}

export async function captureStarfieldPixels(
  page: Page, canvas: Locator, { retainLargeComponents = false, background = "" } = {},
): Promise<StarfieldPixelCapture> {
  const base64 = await capturePresentedStarCanvas(page, canvas);
  const analysis = await page.evaluate(async ({ base64Capture, retainLargeComponents, background }) => {
    const image = new Image();
    image.src = `data:image/png;base64,${base64Capture}`;
    await image.decode();
    const decoded = document.createElement("canvas");
    decoded.width = image.naturalWidth;
    decoded.height = image.naturalHeight;
    const context = decoded.getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("Two-dimensional pixel-analysis context unavailable");
    context.drawImage(image, 0, 0);

    const { width, height } = decoded;
    const data = context.getImageData(0, 0, width, height).data;
    let backing: Uint8ClampedArray | undefined;
    if (background) {
      const reference = new Image();
      reference.src = `data:image/png;base64,${background}`;
      await reference.decode();
      if (reference.naturalWidth !== width || reference.naturalHeight !== height) throw new Error("Mismatched star reference camera raster");
      context.drawImage(reference, 0, 0);
      backing = context.getImageData(0, 0, width, height).data;
    }
    const horizontalBins = [0, 0, 0, 0];
    const coreMask = new Uint8Array(width * height);
    let bright = 0;
    let colorful = 0;
    let gold = 0;
    let white = 0;
    let cool = 0;
    let roseViolet = 0;
    let starCool = 0;
    let starRoseViolet = 0;

    for (let index = 0; index < width * height; index++) {
      const red = data[index * 4];
      const green = data[index * 4 + 1];
      const blue = data[index * 4 + 2];
      // Apply the same 24-level local contrast floor as the independent
      // richness probe, here relative to the exact background at this pixel.
      // A bright dust lane can otherwise count even a faint diffuse wash as
      // part of an opaque jewel. The native RGB and halo gates follow below.
      if (backing && Math.max(red - backing[index * 4], green - backing[index * 4 + 1], blue - backing[index * 4 + 2]) < 24) continue;
      const maximum = Math.max(red, green, blue);
      const minimum = Math.min(red, green, blue);
      if (maximum >= 145) {
        bright += 1;
        const x = index % width;
        horizontalBins[Math.min(3, Math.floor((x / width) * 4))] += 1;
      }
      // Count luminous facets, not the deliberately colorful pastel canopy.
      // The old 90–100 channel floor admitted broad areas of the background
      // gradient and made aurora/sky color look like star pixels. Requiring a
      // bright channel and adequate summed light preserves small pastel stars
      // while excluding low-energy atmospheric fields.
      if ((maximum >= 145 && maximum - minimum >= 35 && red + green + blue >= 350)
        || (minimum >= 155 && maximum - minimum <= 55)) coreMask[index] = 1;
      if (maximum >= 145 && maximum - minimum >= 35 && red + green + blue >= 350) colorful += 1;
      // The authored dark-theme gold is #fff4b8: pale yellow has only an
      // 11-step red/green separation but a much larger green/blue separation.
      // This relationship admits only the dedicated gold palette entry.
      const redGreen = red - green;
      const greenBlue = green - blue;
      if (red >= 115 && green >= 85 && redGreen >= 4 && greenBlue >= 18
        && greenBlue >= redGreen * 1.2) gold += 1;
      if (minimum >= 155 && maximum - minimum <= 55) white += 1;
      if (maximum >= 145 && blue >= 130 && (blue - red >= 35 || green - red >= 35)) cool += 1;
      if (Math.max(red, blue) >= 145 && green + 22 <= Math.max(red, blue)) roseViolet += 1;
      // Star facets blend additively. Measure their hue independently of the
      // changing sky, retaining the displayed brightness and contrast gates.
      // Only an unclipped pixel has a recoverable RGB contribution. A planet
      // covering a facet contributes no delta and fails the gate above.
      if (backing && maximum >= 145 && maximum < 255) {
        const r = red - backing[index * 4];
        const g = green - backing[index * 4 + 1];
        const b = blue - backing[index * 4 + 2];
        const scale = 255 / Math.max(r, g, b);
        if (blue >= 130 && b * scale >= 130 && (Math.max(g, b) - r) * scale >= 35) starCool++;
        if (Math.max(red, blue) >= 145 && Math.max(r, b) * scale >= 145
          && (Math.max(r, b) - g) * scale >= 22) starRoseViolet++;
      }
    }

    const componentAreas: number[] = [];
    const largeComponents: number[][] = [];
    const queue = new Int32Array(width * height);
    for (let start = 0; start < coreMask.length; start++) {
      if (!coreMask[start]) continue;
      let head = 0;
      let tail = 1;
      let area = 0;
      queue[0] = start;
      coreMask[start] = 0;
      while (head < tail) {
        const current = queue[head++];
        area += 1;
        const x = current % width;
        const y = Math.floor(current / width);
        for (let offsetY = -1; offsetY <= 1; offsetY++) {
          for (let offsetX = -1; offsetX <= 1; offsetX++) {
            if ((!offsetX && !offsetY) || x + offsetX < 0 || x + offsetX >= width || y + offsetY < 0 || y + offsetY >= height) continue;
            const neighbor = current + offsetY * width + offsetX;
            if (!coreMask[neighbor]) continue;
            coreMask[neighbor] = 0;
            queue[tail++] = neighbor;
          }
        }
      }
      componentAreas.push(area);
      if (retainLargeComponents && area > 180) largeComponents.push(Array.from(queue.subarray(0, tail)));
    }

    return { largeComponents, metrics: {
      width,
      height,
      bright,
      colorful,
      gold,
      white,
      cool,
      roseViolet,
      starCool,
      starRoseViolet,
      horizontalBins,
      components: componentAreas.length,
      pinpoint: componentAreas.filter((area) => area <= 4).length,
      far: componentAreas.filter((area) => area >= 5 && area <= 24).length,
      near: componentAreas.filter((area) => area >= 25 && area <= 180).length,
      fields: componentAreas.filter((area) => area > 180).length,
      largest: Math.max(0, ...componentAreas),
    } };
  }, { base64Capture: base64, retainLargeComponents, background });
  return { base64, ...analysis };
}

/** Measures the presented WebGL pixels while discarding the PNG payload. */
export async function measureStarfieldPixels(page: Page, canvas: Locator): Promise<StarfieldPixelMetrics> {
  return (await captureStarfieldPixels(page, canvas)).metrics;
}

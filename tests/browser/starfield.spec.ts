import { Matrix3 } from "three";
import { selectPlotLayer } from "./helpers/plot";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { createStarfieldPlan, STARFIELD_LIMITS } from "../../app/starfield";
import { matchNativeStarComponent, projectNativeStarFootprints } from "../helpers/starfield-native-footprint";
import { createStarPlacements } from "../../app/viewModel";
import { capturePresentedStarCanvas, captureStarfieldPixels, measureStarfieldPixels, type StarfieldPixelMetrics } from "./starfieldPixels";
import {
  referenceFieldCount, referenceFieldPinpoints, referenceProjectedArea, STARFIELD_DENSITY_REFERENCE,
} from "../helpers/starfield-density";

async function openSession(page: Page) {
  await page.goto("/");
  const privacyDialog = page.getByRole("dialog", { name: "HOW SHOULD THIS GAME REMEMBER YOU?" });
  await expect(privacyDialog).toBeVisible();
  await page.getByRole("button", { name: "PLAY WITHOUT BROWSER SAVING" }).click();
  await expect(privacyDialog).toBeHidden();
  await expect(page.locator(".battlefield-canvas")).toHaveCount(1, { timeout: 45_000 });
}

async function openStars(page: Page) {
  return selectPlotLayer(page, "stars");
}

async function sweep(plot: Locator, key: string, steps: number) {
  await plot.focus();
  await plot.evaluate((element, { key, steps }) => {
    for (let step = 0; step < steps; step++) {
      element.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
    }
  }, { key, steps });
}

// The 320×681 portrait field spans only 20.45° horizontally. A 27.5°
// change of bearing exposes a disjoint sample of the same star population.
// Keep the area and shape contracts on the original frame alone.
async function lookEast(plot: Locator) {
  await sweep(plot, "ArrowLeft", 4);
  await expect(plot.locator(".plot-data-telemetry strong")).toHaveText(/028°/);
}

async function openUpperSky(page: Page) {
  const plot = await selectPlotLayer(page, "sky");
  await expect(plot).toHaveAttribute("data-rendered-layer", "sky", { timeout: 15_000 });
  // The opening view crosses the horizon and its opaque stratocumulus
  // bank. Look up by one vertical field of view for the stellar census.
  // Use the same ordinary camera input in both matched exposures.
  await sweep(plot, "ArrowDown", 9);
  await expect(plot.locator(".plot-data-telemetry")).toContainText("ELEVATION +62°");
  await waitForBackgroundPaint(page);
  return plot;
}

async function openVisualizationOnCompactView(page: Page) {
  if ((page.viewportSize()?.width ?? 1_000) > 760) return;
  await page.locator(".mobile-disclosure summary").click();
  await page.getByRole("button", { name: "VISUALIZATION", exact: true }).click();
}

async function installStarfieldProbe(page: Page, seed = 0x00c0ffee) {
  await page.addInitScript((initialSeed) => {
    // Stars and Sky share the renderer's decoded paint textures. The shader
    // receives 1 for the distant disc alone and 2 once both cloud maps are
    // available. The fallback panorama can finish decoding before either.
    const gl = WebGL2RenderingContext.prototype;
    const locate = gl.getUniformLocation;
    const upload = gl.uniform1f;
    const paint = new WeakSet<WebGLUniformLocation>();
    gl.getUniformLocation = function (program, name) {
      const location = locate.call(this, program, name);
      if (location && name === "skyApplied") paint.add(location);
      return location;
    };
    gl.uniform1f = function (location, value) {
      upload.call(this, location, value);
      if (value === 2 && location && paint.has(location) && this.canvas instanceof HTMLCanvasElement) {
        this.canvas.dataset.skyPaintReady = "true";
      }
    };
    Object.defineProperty(globalThis.crypto, "getRandomValues", {
      configurable: true,
      value: (view: Uint8Array) => {
        // Render retries and remounts must receive the same visual fixture entropy.
        let state = initialSeed >>> 0;
        const bytes = new Uint8Array(view.buffer, view.byteOffset, view.byteLength);
        for (let index = 0; index < bytes.length; index += 1) {
          state ^= state << 13;
          state ^= state >>> 17;
          state ^= state << 5;
          bytes[index] = state & 0xff;
        }
        return view;
      },
    });
  }, seed);
}

async function waitForStablePaint(page: Page) {
  await page.evaluate(() => new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
}

async function waitForBackgroundPaint(page: Page) {
  await expect(page.locator(".battlefield-canvas > canvas"))
    .toHaveAttribute("data-sky-paint-ready", "true", { timeout: 15_000 });
  await waitForStablePaint(page);
}

/** Reproduce the same reduced-motion scene and camera while omitting only
 * the GPU batch carrying the native star facets. This is a test-page hook.
 * It leaves the actual rendered frame and independent halo geometry intact. */
async function captureStarBackdrops(page: Page) {
  const reference = await page.context().newPage();
  try {
    await reference.addInitScript(() => {
      const draw = WebGL2RenderingContext.prototype.drawArraysInstanced;
      WebGL2RenderingContext.prototype.drawArraysInstanced = function (mode, first, count, instances) {
        const program = this.getParameter(this.CURRENT_PROGRAM) as WebGLProgram | null;
        if (program && this.getAttribLocation(program, "aFacetHalo") !== -1) {
          (this.canvas as HTMLCanvasElement).dataset.starBatchOmitted = "true";
          return;
        }
        draw.call(this, mode, first, count, instances);
      };
    });
    await installStarfieldProbe(reference);
    await openSession(reference);
    await openVisualizationOnCompactView(reference);
    await reference.locator(".time-control").getByRole("button", { name: "night", exact: true }).click();
    const plot = await openStars(reference);
    const canvas = reference.locator(".battlefield-canvas > canvas");
    await expect(plot).toHaveAttribute("data-rendered-layer", "stars");
    await expect(canvas).toHaveAttribute("data-star-batch-omitted", "true");
    await waitForBackgroundPaint(reference);
    const stars = await capturePresentedStarCanvas(reference, canvas);
    let east: string | undefined;
    if ((page.viewportSize()?.width ?? 1_000) <= 760) {
      await lookEast(plot);
      east = await capturePresentedStarCanvas(reference, canvas);
      await sweep(plot, "ArrowRight", 4);
    }
    await openUpperSky(reference);
    return { stars, east, sky: await capturePresentedStarCanvas(reference, canvas) };
  } finally {
    await reference.close();
  }
}

async function readStarfieldCaptureEnvironment(canvas: Locator) {
  return canvas.evaluate((node) => {
    const element = node as HTMLCanvasElement;
    const context = element.getContext("webgl2");
    const debug = context?.getExtension("WEBGL_debug_renderer_info") as {
      UNMASKED_VENDOR_WEBGL: number;
      UNMASKED_RENDERER_WEBGL: number;
    } | null;
    const plot = element.parentElement;
    const bounds = element.getBoundingClientRect();
    return {
      seed: plot?.dataset.starfieldSeed ?? null,
      animation: plot?.dataset.starfieldAnimation ?? null,
      cssWidth: bounds.width,
      cssHeight: bounds.height,
      backingWidth: element.width,
      backingHeight: element.height,
      devicePixelRatio: window.devicePixelRatio,
      browser: navigator.userAgent,
      webglVersion: context ? String(context.getParameter(context.VERSION)) : null,
      webglVendor: context
        ? String(context.getParameter(debug?.UNMASKED_VENDOR_WEBGL ?? context.VENDOR))
        : null,
      webglRenderer: context
        ? String(context.getParameter(debug?.UNMASKED_RENDERER_WEBGL ?? context.RENDERER))
        : null,
    };
  });
}

async function cleanStarCanvasCapture(canvas: Locator) {
  return (await canvas.screenshot()).toString("base64");
}

async function changedStarPixelCount(page: Page, first: string, second: string) {
  return page.evaluate(async ({ leftCapture, rightCapture }) => {
    const decode = async (capture: string) => {
      const image = new Image();
      image.src = `data:image/png;base64,${capture}`;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) throw new Error("Star-motion comparison context unavailable");
      context.drawImage(image, 0, 0);
      return context.getImageData(0, 0, canvas.width, canvas.height);
    };
    const [left, right] = await Promise.all([decode(leftCapture), decode(rightCapture)]);
    if (left.width !== right.width || left.height !== right.height) return Number.POSITIVE_INFINITY;
    let changed = 0;
    for (let index = 0; index < left.data.length; index += 4) {
      const difference = Math.abs(left.data[index] - right.data[index])
        + Math.abs(left.data[index + 1] - right.data[index + 1])
        + Math.abs(left.data[index + 2] - right.data[index + 2]);
      if (difference >= 18) changed += 1;
    }
    return changed;
  }, { leftCapture: first, rightCapture: second });
}

type RenderedCompositionOptions = {
  checkLargestField?: boolean;
  requireColorEvidence?: boolean;
  atmosphericComposite?: boolean;
  nativeLargestVerified?: boolean;
  east?: StarfieldPixelMetrics;
};

function expectRenderedComposition(
  metrics: StarfieldPixelMetrics,
  compact: boolean,
  {
    checkLargestField = true,
    requireColorEvidence = true,
    atmosphericComposite = false,
    nativeLargestVerified = false,
    east,
  }: RenderedCompositionOptions = {},
) {
  // Thousands of distant instances intentionally resolve into hundreds of
  // discrete crystalline components instead of screen-dominating diamonds.
  // Sky additionally composites clouds/aurora and therefore uses lower direct
  // star-pixel floors while retaining complete horizontal coverage.
  expect(metrics.bright).toBeGreaterThan(atmosphericComposite
    ? compact ? 1_400 : 2_200
    : compact ? 2_000 : 7_000);
  expect(metrics.white).toBeGreaterThan(atmosphericComposite
    ? compact ? 300 : 650
    : compact ? 900 : 3_000);
  if (requireColorEvidence) {
    // Tiny high-contrast components distinguish individual glints from the
    // continuous painted background. Aurora appears only in the Sky samples.
    expect(metrics.white).toBeGreaterThan(metrics.colorful * 0.82);
    if (east) {
      expect(east.white).toBeGreaterThan(east.colorful * 0.82);
      for (const exposure of [metrics, east]) {
        expect(exposure.starCool).toBeGreaterThan(0);
        expect(exposure.starRoseViolet).toBeGreaterThan(0);
      }
    }
    expect(metrics.colorful + (east?.colorful ?? 0)).toBeGreaterThan(compact ? 700 : 2_000);
    expect(metrics.starCool + (east?.starCool ?? 0)).toBeGreaterThan(compact ? 500 : 1_400);
    expect(metrics.starRoseViolet + (east?.starRoseViolet ?? 0)).toBeGreaterThan(compact ? 400 : 1_200);
  }
  metrics.horizontalBins.forEach((count) => expect(count).toBeGreaterThan(atmosphericComposite
    ? compact ? 200 : 450
    : compact ? 350 : 1_200));
  if (checkLargestField) {
    // Retain the merged release's >200 portrait count as a second independent
    // sparse-frame guard, then compare equal angular fields. The reference
    // check preserves the original desktop >650 Stars and >450 Sky floors.
    expect(metrics.components).toBeGreaterThan(compact
      ? 200
      : atmosphericComposite ? 450 : 650);
    expect(referenceFieldCount(metrics.components, metrics.width, metrics.height))
      .toBeGreaterThan(atmosphericComposite ? 450 : 650);
    // Compare equal angular coverage. A 320 x 681 portrait frame sees only
    // 29.17% of the reference desktop frustum; its 99 actual pinpoints are
    // denser than the desktop's 305. Do not alter the renderer to inflate a
    // raw count in a narrower view. Keep the existing >300 reference floor.
    expect(referenceFieldPinpoints(metrics.pinpoint, metrics.width, metrics.height))
      .toBeGreaterThan(STARFIELD_DENSITY_REFERENCE.minimumPinpoints);
    expect(metrics.far).toBeGreaterThan(atmosphericComposite
      ? compact ? 70 : 120
      : compact ? 70 : 220);
    expect(metrics.near).toBeGreaterThan(atmosphericComposite
      ? compact ? 10 : 15
      : compact ? 10 : 40);
    const resolvedFacets = metrics.far + metrics.near;
    // A populous distant canopy should contain many one-to-four-pixel glints.
    // Still require hundreds of materially resolved five-to-180-pixel facets
    // and a majority mixed-scale composition, without forcing them to exceed
    // the legitimate pinpoint population by an arbitrary two-to-one ratio.
    expect(resolvedFacets).toBeGreaterThan(atmosphericComposite
      ? compact ? 90 : 140
      : compact ? 90 : 300);
    expect(resolvedFacets / metrics.components).toBeGreaterThan(0.22);
    // A few touching facets are expected in an overwhelming canopy, but no
    // connected patch may become a painted nebula or screen-dominating blob.
    expect(metrics.fields).toBeLessThanOrEqual(atmosphericComposite
      ? compact ? 4 : 12
      : compact ? 2 : 8);
    expect(metrics.largest).toBeGreaterThan(20);
    // Compare a local feature at the original 648-pixel reference focal length.
    // A taller raster resolves the same projected facet into more pixels;
    // horizontal extent changes field coverage rather than local feature size.
    // The empirical cap remains the fast guard. A still Stars capture may
    // additionally prove that every pixel of every exceedance belongs inside
    // one independently projected ORIGINAL native jewel, including its halo.
    // This does not accept a union of several stars or a broad diffuse patch.
    if (!nativeLargestVerified) expect(referenceProjectedArea(metrics.largest, metrics.height))
      .toBeLessThanOrEqual(compact ? 260 : 520);
  }
}

function exactWhiteDominantModelComposition(seed: number, skySeed:number, skyRotation:Matrix3) {
  const plan = createStarfieldPlan({
    seed,skySeed,skyRotation,
    theme: "dark",
    placements: createStarPlacements(seed, STARFIELD_LIMITS.fieldStars),
    visibleCount: STARFIELD_LIMITS.fieldStars,
  });
  const radii = plan.stars
    .map((star) => Math.hypot(star.x, star.y, star.z))
    .sort((left, right) => left - right);
  return {
    total: plan.stars.length,
    whiteOrNearWhite: plan.stars.filter((star) => star.colorIndex <= STARFIELD_LIMITS.whiteColorIndexMax).length,
    pureWhite: plan.stars.filter((star) => star.colorIndex === 0).length,
    colorAccents: plan.stars.filter((star) => star.colorIndex > STARFIELD_LIMITS.whiteColorIndexMax).length,
    // Palette index 11 is the canopy's dedicated pale-gold light in both
    // themes; projection and additive blending need only preserve a restrained
    // visible subset of this exact generated population.
    paleGoldLights: plan.stars.filter((star) => star.colorIndex === 11).length,
    jewelFacets: plan.stars.filter((star) => star.prominence === "jewel").length,
    movingLights: plan.counts.swirling,
    stillLights: plan.counts.still,
    shiftHzRange: [STARFIELD_LIMITS.minShiftHz, STARFIELD_LIMITS.maxShiftHz],
    shiftDistanceRange: [STARFIELD_LIMITS.minShiftWorldUnits, STARFIELD_LIMITS.maxShiftWorldUnits],
    halo: {
      radius: STARFIELD_LIMITS.haloRadius,
      alphaFactor: STARFIELD_LIMITS.haloAlphaFactor,
      maximumAlpha: STARFIELD_LIMITS.maxHaloAlpha,
    },
    radialRange: Number((radii.at(-1)! - radii[0]).toFixed(3)),
    radialQuantiles: [0.05, 0.1, 0.25, 0.5, 0.75, 0.9, 0.95].map((fraction) => (
      Number(radii[Math.floor((radii.length - 1) * fraction)].toFixed(3))
    )),
  };
}

test("actual Stars and Sky pixels form a white-dominant crystalline canopy with restrained color accents", async ({ page }, testInfo) => {
  test.setTimeout(180_000); // The matched background opens a second full WebGL scene on software-rendered CI.
  // Pixel thresholds need a reproducible composition. A separate test below
  // retains native cryptographic entropy and proves that fresh sessions differ.
  const { stars: background, east: eastBackground, sky: skyBackground } = await captureStarBackdrops(page);
  await installStarfieldProbe(page);
  await openSession(page);
  await openVisualizationOnCompactView(page);
  await page.locator(".time-control").getByRole("button", { name: "night", exact: true }).click();
  const plot = await openStars(page);
  await expect(plot).toHaveAttribute("data-rendered-layer", "stars", { timeout: 15_000 });
  const canvas = plot.locator(":scope > canvas");
  const compact = (page.viewportSize()?.width ?? 1_000) <= 760;
  // 0x00c0ffee seeds the deterministic crypto stream; the application then
  // derives its actual model seed from the voyage entropy and sky edition.
  // Prove and use the seed rendered by this exact canvas so model evidence
  // cannot silently describe a different starfield.
  const renderedSeed = Number(await plot.getAttribute("data-starfield-seed"));
  const skySeed=Number(await plot.getAttribute("data-sky-seed"));
  const values=(await plot.getAttribute("data-sky-rotation"))!.split(",").map(Number);
  const skyRotation=new Matrix3().fromArray(values);
  expect(skyRotation.determinant()).toBeCloseTo(1,10);
  expect(renderedSeed).toBe(3_455_804_930);
  expect(skySeed).toBe(877_532_645);
  await expect(plot).toHaveAttribute("data-starfield-nebulae","20");
  await expect(plot).toHaveAttribute("data-starfield-animation", "still");
  const modelComposition = exactWhiteDominantModelComposition(renderedSeed,skySeed,skyRotation);
  expect(modelComposition).toEqual({
    total: 15_360,
    whiteOrNearWhite: 12_110,
    pureWhite: 5_441,
    colorAccents: 3_250,
    paleGoldLights: 333,
    jewelFacets: 1_442,
    movingLights: 14_880,
    stillLights: 480,
    shiftHzRange: [0.18, 0.48],
    shiftDistanceRange: [2.8, 9.6],
    halo: { radius: 1.5, alphaFactor: 0.26, maximumAlpha: 0.23 },
    radialRange: 315.96,
    radialQuantiles: [127.107, 155.681, 206.419, 264.635, 325.757, 367.153, 385.6],
  });
  await testInfo.attach("starfield-model-composition.json", {
    body: JSON.stringify(modelComposition, null, 2),
    contentType: "application/json",
  });

  await waitForBackgroundPaint(page);
  await waitForStablePaint(page);
  const environmentBefore = await readStarfieldCaptureEnvironment(canvas);
  await waitForStablePaint(page);
  const environmentAfter = await readStarfieldCaptureEnvironment(canvas);
  await testInfo.attach("starfield-dark-render-environment.json", {
    body: JSON.stringify({ before: environmentBefore, after: environmentAfter }, null, 2),
    contentType: "application/json",
  });
  expect(environmentAfter).toEqual(environmentBefore);
  expect(environmentAfter.seed).toBe(String(renderedSeed));
  expect(environmentAfter.animation).toBe("still");
  expect(Math.abs(environmentAfter.backingWidth
    - environmentAfter.cssWidth * environmentAfter.devicePixelRatio)).toBeLessThanOrEqual(1);
  expect(Math.abs(environmentAfter.backingHeight
    - environmentAfter.cssHeight * environmentAfter.devicePixelRatio)).toBeLessThanOrEqual(1);

  await testInfo.attach("starfield-dark-background.png", { body: Buffer.from(background, "base64"), contentType: "image/png" });
  const darkCapture = await captureStarfieldPixels(page, canvas, { retainLargeComponents: true, background });
  await waitForStablePaint(page);
  const repeatedDarkCapture = await captureStarfieldPixels(page, canvas, { background });
  const darkMetrics = darkCapture.metrics;
  await testInfo.attach("starfield-dark-canvas.png", {
    body: Buffer.from(darkCapture.base64, "base64"),
    contentType: "image/png",
  });
  await testInfo.attach("starfield-dark-canvas-repeat.png", {
    body: Buffer.from(repeatedDarkCapture.base64, "base64"),
    contentType: "image/png",
  });
  await testInfo.attach("starfield-dark-pixel-metrics.json", {
    body: JSON.stringify(darkMetrics, null, 2),
    contentType: "application/json",
  });
  await testInfo.attach("starfield-dark-capture-stability.json", {
    body: JSON.stringify({
      identicalPng: repeatedDarkCapture.base64 === darkCapture.base64,
      identicalMetrics: JSON.stringify(repeatedDarkCapture.metrics) === JSON.stringify(darkCapture.metrics),
      first: darkCapture.metrics,
      second: repeatedDarkCapture.metrics,
    }, null, 2),
    contentType: "application/json",
  });
  expect(repeatedDarkCapture.metrics).toEqual(darkCapture.metrics);
  expect(repeatedDarkCapture.base64 === darkCapture.base64, "reduced-motion frames must be byte-identical").toBe(true);
  const oversized = darkCapture.largeComponents.filter((pixels) => (
    referenceProjectedArea(pixels.length, darkMetrics.height) > (compact ? 260 : 520)
  ));
  if (referenceProjectedArea(darkMetrics.largest, darkMetrics.height) > (compact ? 260 : 520)) {
    // Prove the pixel analysis supplied the actual largest component before
    // allowing geometric evidence to replace the empirical scalar guard.
    expect(Math.max(0, ...oversized.map((pixels) => pixels.length))).toBe(darkMetrics.largest);
  }
  const footprints = projectNativeStarFootprints(createStarfieldPlan({
    seed: renderedSeed, skySeed, skyRotation, theme: "dark", placements: createStarPlacements(renderedSeed, STARFIELD_LIMITS.fieldStars),
    visibleCount: STARFIELD_LIMITS.fieldStars,
  }).stars, darkMetrics.width, darkMetrics.height);
  const nativeProofs = oversized.map((pixels) => ({
    area: pixels.length,
    x: Math.round(pixels.reduce((sum, index) => sum + index % darkMetrics.width, 0) / pixels.length),
    y: Math.round(pixels.reduce((sum, index) => sum + Math.floor(index / darkMetrics.width), 0) / pixels.length),
    native: matchNativeStarComponent(pixels, darkMetrics.width, darkMetrics.height, footprints),
  }));
  await testInfo.attach("starfield-native-component-proof.json", {
    body: JSON.stringify(nativeProofs, null, 2), contentType: "application/json",
  });
  for (const proof of nativeProofs) expect(proof.native, `All ${proof.area} pixels must fit one original native halo`).not.toBeNull();
  let east: StarfieldPixelMetrics | undefined;
  if (eastBackground) {
    await lookEast(plot);
    const sample = await captureStarfieldPixels(page, canvas, { background: eastBackground });
    east = sample.metrics;
    await testInfo.attach("starfield-east-canvas.png", { body: Buffer.from(sample.base64, "base64"), contentType: "image/png" });
    await testInfo.attach("starfield-east-pixel-metrics.json", { body: JSON.stringify(east), contentType: "application/json" });
    await sweep(plot, "ArrowRight", 4);
    await expect(plot.locator(".plot-data-telemetry strong")).toHaveText(/000°/);
  }
  expectRenderedComposition(darkMetrics, compact, { nativeLargestVerified: nativeProofs.length > 0, east });
  // The exact model above owns compact source presence, where subpixel
  // projection can erase the narrow probe. Preserve the original positive
  // rendered floor at the regular viewport and independently prevent gold
  // from becoming a dominant visible accent field.
  const goldPixels = darkMetrics.gold;
  await testInfo.attach("starfield-gold-accent-pixels.json", {
    body: JSON.stringify({ compact, goldPixels }, null, 2),
    contentType: "application/json",
  });
  if (!compact) expect(goldPixels).toBeGreaterThan(15);
  expect(goldPixels / darkMetrics.colorful).toBeLessThanOrEqual(0.25);

  await page.getByRole("button", { name: "Switch to light interface" }).click();
  await expect(page.locator(".app")).toHaveClass(/theme-light/);
  await expect(plot).toHaveAttribute("data-rendered-layer", "stars", { timeout: 15_000 });
  await expect(plot).toHaveAttribute("data-rendered-theme", "light", { timeout: 15_000 });
  const lightMetrics = await measureStarfieldPixels(page, canvas);
  // The light theme's pastel background legitimately satisfies the chroma
  // detector across most of the canvas. Keep the real white-light and spatial
  // distribution floors here; the dark Stars capture and exact model contract
  // above own white-versus-color composition.
  await testInfo.attach("starfield-light-pixel-metrics.json", {
    body: JSON.stringify(lightMetrics, null, 2),
    contentType: "application/json",
  });
  expectRenderedComposition(lightMetrics, compact, {
    checkLargestField: false,
    requireColorEvidence: false,
  });

  await page.getByRole("button", { name: "Switch to dark interface" }).click();
  const skyPlot = await openUpperSky(page);
  const { metrics: skyMetrics, base64: skyImage } = await captureStarfieldPixels(page, skyPlot.locator(":scope > canvas"), { background: skyBackground });
  await testInfo.attach("starfield-sky-canvas.png", { body: Buffer.from(skyImage, "base64"), contentType: "image/png" });
  await testInfo.attach("starfield-sky-pixel-metrics.json", {
    body: JSON.stringify(skyMetrics, null, 2),
    contentType: "application/json",
  });
  // The Sky canvas includes its atmospheric gradient and, where generated,
  // aurora. Those pixels legitimately satisfy chroma detectors independently
  // of the stars. Preserve a strong real white-star floor and facet geometry;
  // the exact model evidence above owns white/color composition in this view.
  expectRenderedComposition(skyMetrics, compact, {
    requireColorEvidence: false,
    atmosphericComposite: true,
  });
});

test("the star layer exposes a bounded deterministic model and an equivalent screen-reader description", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "Desktop starfield assertion");
  await openSession(page);
  await page.locator(".time-control").getByRole("button", { name: "night", exact: true }).click();
  const plot = await openStars(page);
  await expect(plot).toHaveAccessibleName("Interactive three-dimensional tactical plot");
  await expect(plot).toHaveAttribute("data-render-scheduling", "event-driven");

  const field = await plot.evaluate((element) => ({
    seed: element.dataset.starfieldSeed,
    stars: Number(element.dataset.starfieldStars),
    near: Number(element.dataset.starfieldNear),
    far: Number(element.dataset.starfieldFar),
    still: Number(element.dataset.starfieldStill),
    swirling: Number(element.dataset.starfieldSwirling),
    fieldStars: Number(element.dataset.starfieldFieldStars),
    nebulaStars: Number(element.dataset.starfieldNebulaStars),
    nebulae: Number(element.dataset.starfieldNebulae),
    meshes: Number(element.dataset.starfieldMeshes),
    occlusion: element.dataset.starfieldOcclusion,
    animation: element.dataset.starfieldAnimation,
    canopy: element.dataset.skyCanopy,
    descriptionIds: element.getAttribute("aria-describedby"),
  }));

  expect(field.seed).toMatch(/^\d+$/);
  expect(field.stars).toBeGreaterThan(0);
  expect(field.stars).toBeLessThanOrEqual(15_360);
  expect(field.near + field.far).toBe(field.stars);
  expect(field.still + field.swirling).toBe(field.stars);
  expect(field.fieldStars + field.nebulaStars).toBe(field.stars);
  expect(field.near).toBeGreaterThan(0);
  expect(field.far).toBeGreaterThan(0);
  expect(field.still).toBeGreaterThan(0);
  expect(field.swirling).toBeGreaterThan(0);
  expect(field.fieldStars).toBeGreaterThan(0);
  expect(field.fieldStars).toBeLessThanOrEqual(3_072);
  expect(field.nebulaStars).toBeGreaterThan(768);
  expect(field.nebulaStars).toBe(12_288);
  expect(field.nebulae).toBeGreaterThanOrEqual(12);
  expect(field.nebulae).toBeLessThanOrEqual(30);
  expect(field.meshes).toBe(1);
  expect(field.occlusion).toBe("scene-depth");
  expect(field.animation).toBe("still");
  expect(field.canopy).toBe("faceted-pastel-gradient");
  expect(field.descriptionIds).toContain("starfield-visual-note");
  expect(field.descriptionIds).toContain("contact-visual-note");

  await expect(plot.locator(".fallback-stars i.field.near").first()).toBeAttached();
  await expect(plot.locator(".fallback-stars i.field.far").first()).toBeAttached();
  await expect(plot.locator(".fallback-stars i.still").first()).toBeAttached();
  await expect(plot.locator(".fallback-stars i.swirling").first()).toBeAttached();
  expect(await plot.locator(".fallback-stars i.nebula").count()).toBeGreaterThan(300);
  await expect(plot.locator(".fallback-stars i.nebula.still").first()).toBeAttached();
  await expect(plot.locator(".fallback-stars i.nebula.swirling").first()).toBeAttached();
  await expect(plot.locator(".fallback-stars i.jewel").first()).toBeAttached();
  await expect(plot.locator(".fallback-nebulae")).toHaveCount(0);

  const description = page.locator("#starfield-visual-note");
  await expect(description).toContainText("artistically enlarged faceted lights spanning radically layered near and far depth");
  await expect(description).toContainText("sky-covering white-dominant crystalline canopy");
  await expect(description).toContainText("restrained pale cyan, lavender, rose, peach, mint, gold, and jewel-color accents");
  await expect(description).toContainText(`disc lights include associations in ${field.nebulae} molecular clouds`);
  await expect(description).toContainText("scene depth and atmospheric fog keep the canopy behind clouds, waves, vessels, and aircraft");
  await expect(description).toContainText(/bounded non-orbital positional wandering/);

  const starData = page.locator(".star-environment-readout");
  await expect(starData.locator("summary")).toContainText("SKY LIGHTS");
  await starData.locator("summary").click();
  await expect(starData).toHaveAttribute("open", "");
  await expect(starData).toContainText("VISIBLE LIGHTS");
  await expect(starData).toContainText("Crystalline canopy");
  await expect(starData).toContainText("tactical contacts are omitted");
  await expect(starData).not.toContainText("OVERLAPPING IRREGULAR HARMONIC DENSITY FIELDS");

  const skyToggle = page.locator(".sky-readout-toggle");
  await expect(skyToggle).not.toHaveAttribute("aria-controls", /.+/);
  await expect(page.locator("#sky-readout-details")).toHaveCount(0);
  await skyToggle.click();
  await expect(skyToggle).toHaveAttribute("aria-controls", "sky-readout-details");
  await expect(page.locator("#sky-readout-details")).toBeVisible();
  await skyToggle.click();
  await expect(skyToggle).not.toHaveAttribute("aria-controls", /.+/);
  await expect(page.locator("#sky-readout-details")).toHaveCount(0);
  await skyToggle.click();

  await plot.focus();
  await plot.press("PageDown");
  const skyPlot = page.locator(".battlefield-canvas.layer-sky");
  await expect(skyPlot).toBeVisible();
  await expect(skyPlot).toHaveAttribute("data-starfield-occlusion", "scene-depth");
  expect(Number(await skyPlot.getAttribute("data-starfield-nebula-stars"))).toBeGreaterThan(384);
  await expect(page.locator("[aria-live='polite']").filter({ hasText: "View layer changed to sky. No canonical disclosed air estimate is available to render; sensing capability alone never creates a contact marker." })).toHaveCount(1);
});

test("WebGL and fallback occlusion contracts keep celestial points behind the sea and tactical foreground", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "Desktop occlusion assertion");
  await openSession(page);
  await page.locator(".time-control").getByRole("button", { name: "night", exact: true }).click();
  const plot = page.locator(".battlefield-canvas.layer-surface");
  await expect(plot).toHaveAttribute("data-starfield-occlusion", "scene-depth");
  await expect(plot).toHaveAttribute("data-starfield-meshes", "1");
  await expect(plot.locator(".fallback-stars i.nebula").first()).toBeAttached();

  const stacking = await plot.evaluate((element) => {
    const stars = element.querySelector<HTMLElement>(".fallback-stars");
    const waves = element.querySelector<HTMLElement>(".fallback-waves");
    const point = element.querySelector<HTMLElement>(".fallback-stars i");
    if (!stars || !waves || !point) throw new Error("Fallback occlusion layers are missing");
    return {
      stars: Number(getComputedStyle(stars).zIndex),
      point: Number(getComputedStyle(point).zIndex),
      waves: Number(getComputedStyle(waves).zIndex),
    };
  });
  expect(stacking.stars).toBe(0);
  expect(stacking.point).toBe(0);
  expect(stacking.waves).toBeGreaterThan(stacking.stars);
});

test("a fresh play session receives a new star and nebula arrangement", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "Desktop entropy assertion");
  await openSession(page);
  const firstSeed = await page.locator(".battlefield-canvas").getAttribute("data-starfield-seed");
  await page.reload();
  await page.getByRole("button", { name: "PLAY WITHOUT BROWSER SAVING" }).click();
  const secondSeed = await page.locator(".battlefield-canvas").getAttribute("data-starfield-seed");
  expect(firstSeed).toMatch(/^\d+$/);
  expect(secondSeed).toMatch(/^\d+$/);
  expect(secondSeed).not.toBe(firstSeed);
});

test("dawn and dusk always retain a visible brightest-star cohort", async ({ page }) => {
  await openSession(page);
  await openVisualizationOnCompactView(page);
  const plot = page.locator(".battlefield-canvas");
  await selectPlotLayer(page, "sky");

  for (const [time, minimum] of [["dawn", 64], ["dusk", 96]] as const) {
    await page.locator(".time-control").getByRole("button", { name: time, exact: true }).click();
    await expect(plot).toHaveAttribute("data-time", time);
    expect(Number(await plot.getAttribute("data-starfield-stars"))).toBeGreaterThanOrEqual(minimum);
    expect(Number(await plot.getAttribute("data-starfield-near")) + Number(await plot.getAttribute("data-starfield-far"))).toBeGreaterThanOrEqual(minimum);
    await expect(plot.locator(".fallback-stars i.jewel").first()).toBeAttached();
  }
});

test("reduced motion freezes fallback and WebGL star animation while no-preference allows emphatic bounded motion", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "Desktop media-preference assertion");
  test.setTimeout(process.env.CI ? 180_000 : 90_000);
  await openSession(page);
  await page.locator(".time-control").getByRole("button", { name: "night", exact: true }).click();
  const plot = await openStars(page);
  await expect(plot).toHaveAttribute("data-starfield-animation", "still");
  const reducedCanvas = plot.locator(":scope > canvas");
  const reducedBefore = await cleanStarCanvasCapture(reducedCanvas);
  await page.waitForTimeout(850);
  const reducedAfter = await cleanStarCanvasCapture(reducedCanvas);
  expect(await changedStarPixelCount(page, reducedBefore, reducedAfter)).toBeLessThan(8);
  const reducedAnimation = await page.locator(".fallback-stars i").first().evaluate((star) => getComputedStyle(star).animationName);
  expect(reducedAnimation).toBe("none");
  const reducedNebulaAnimation = await page.locator(".fallback-stars i.nebula.swirling").first().evaluate((nebula) => getComputedStyle(nebula).animationName);
  expect(reducedNebulaAnimation).toBe("none");

  // Compare the same field on the same canvas across a live preference change.
  const seed = await plot.getAttribute("data-starfield-seed");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(plot).toHaveAttribute("data-starfield-seed", seed!);
  await expect(plot).toHaveAttribute("data-starfield-animation", "alive-bounded-wander");
  await expect(plot).toHaveAttribute("data-render-scheduling", "animated");
  const movingCanvas = plot.locator(":scope > canvas");
  const movingBefore = await cleanStarCanvasCapture(movingCanvas);
  await page.waitForTimeout(850);
  const movingAfter = await cleanStarCanvasCapture(movingCanvas);
  expect(await changedStarPixelCount(page, movingBefore, movingAfter)).toBeGreaterThan(
    (page.viewportSize()?.width ?? 1_000) <= 760 ? 1_600 : 5_500,
  );
  const allowedAnimation = await page.locator(".fallback-stars i").first().evaluate((star) => ({
    name: getComputedStyle(star).animationName,
    duration: Number.parseFloat(getComputedStyle(star).animationDuration),
  }));
  expect(allowedAnimation.name).toBe("fallback-star-twinkle");
  expect(allowedAnimation.duration).toBeGreaterThanOrEqual(2.4);
  expect(allowedAnimation.duration).toBeLessThanOrEqual(5.5);
  const allowedNebulaAnimation = await page.locator(".fallback-stars i.nebula.swirling").first().evaluate((nebula) => ({
    name: getComputedStyle(nebula).animationName,
    duration: Number.parseFloat(getComputedStyle(nebula).animationDuration),
  }));
  expect(allowedNebulaAnimation.name).toBe("fallback-star-twinkle");
  expect(allowedNebulaAnimation.duration).toBeGreaterThanOrEqual(2.4);
  expect(allowedNebulaAnimation.duration).toBeLessThanOrEqual(5.5);
});

test("repeated view-layer changes reuse one canvas and one stable WebGL context", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "Desktop WebGL lifecycle assertion");
  test.setTimeout(120_000); // Twenty full scene transfers on the CI software renderer.
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.addInitScript(() => {
    (window as typeof window & { __webglContextCreationErrors: number }).__webglContextCreationErrors = 0;
    window.addEventListener("webglcontextcreationerror", () => {
      (window as typeof window & { __webglContextCreationErrors: number }).__webglContextCreationErrors += 1;
    });
  });
  await openSession(page);
  const plot = page.locator(".battlefield-canvas");
  await expect(plot).toHaveAttribute("data-render-scheduling", "event-driven");

  for (let cycle = 0; cycle < 4; cycle++) {
    for (const layer of ["stars", "sky", "air", "surface", "subsurface"]) {
      await selectPlotLayer(page, layer);
      expect(await plot.count(), `cycle ${cycle + 1}, ${layer}; page errors: ${pageErrors.join(" | ")}`).toBe(1);
      await expect(plot, `cycle ${cycle + 1}, ${layer} layer`).toHaveClass(new RegExp(`layer-${layer}`));
      await expect(plot).toHaveAttribute("data-webgl", "ready", { timeout: 15_000 });
      await expect(plot).toHaveAttribute("data-rendered-layer", layer, { timeout: 15_000 });
      await expect(plot).toHaveAttribute("data-starfield-occlusion", "scene-depth");
      await expect(plot.locator(":scope > canvas")).toHaveCount(1);
    }
  }

  expect(await page.evaluate(() => (
    window as typeof window & { __webglContextCreationErrors: number }
  ).__webglContextCreationErrors)).toBe(0);
  expect(pageErrors).toEqual([]);
});

test("the nonvisual contact contract reports detection gating without exposing hidden details", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "Desktop contact accessibility assertion");
  await openSession(page);
  const plot = page.locator(".battlefield-canvas.layer-surface");
  await expect(plot).toHaveAttribute("data-contact-domain", "surface");
  await expect(plot).toHaveAttribute("data-visible-unknown-contacts", "0");
  await expect(plot.locator(".fallback-contact")).toHaveCount(0);
  const noSurfaceEstimate = "No canonical disclosed surface estimate is available to render; sensing capability alone never creates a contact marker.";
  await expect(page.locator("#contact-visual-note")).toHaveText(noSurfaceEstimate);

  const legend = plot.locator(".legend");
  await expect(legend.locator(".legend-items")).toBeHidden();
  expect(await legend.ariaSnapshot()).not.toContain(noSurfaceEstimate);
  await legend.locator("summary").click();
  await expect(legend.locator(".legend-items")).toBeVisible();
  await expect(legend.locator(".legend-items small")).toHaveText(noSurfaceEstimate);
  await legend.locator("summary").click();
  await expect(legend.locator(".legend-items")).toBeHidden();
});

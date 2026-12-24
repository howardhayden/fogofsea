import { test, expect, type Locator, type Page } from "@playwright/test";
import { openPlotData, selectPlotLayer } from "./helpers/plot";

test.use({ hasTouch: true });

// The closer deck framing places the camera at 82° from vertical. The
// readout measures the sightline from the horizon, downward for a ship.
const shipDepression = 8;

async function workspace(page: Page, view: string) {
  if ((page.viewportSize()?.width ?? 1000) > 760) return;
  await page.locator(".mobile-disclosure summary").click();
  await page.getByRole("button", { name: view, exact: true }).click();
}

async function openShipPlot(page: Page, renderer: "webgl" | "fallback") {
  if (renderer === "fallback") {
    await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
        return type === "webgl2" ? null : Reflect.apply(original, this, [type, ...args]);
      } as typeof original;
    });
  }
  await page.goto("/");
  await page.getByRole("button", { name: "PLAY WITHOUT BROWSER SAVING" }).click();
  await workspace(page, "DECISIONS");
  await page.locator(".warfare-grid").getByRole("button", { name: /Intelligence and reconnaissance/ }).click();
  await page.locator("#strategic-end-state").selectOption("access");
  await page.locator("#strategic-primary-theory").selectOption("sun-tzu");
  await page.locator("#strategic-partner-theory").selectOption("clausewitz");
  await page.locator("#strategic-guardrail").selectOption("escalation");
  await page.getByRole("button", { name: "CONTINUE TO FORCE DESIGN" }).click();
  await page.getByRole("button", { name: "Add one Fleet aviation ship", exact: true }).click();
  await workspace(page, "VISUALIZATION");
  const plot = page.locator(".battlefield-canvas");
  // The existing empty scene can already be ready at −7° / range 22.2.
  // Wait for the debounced roster and first hull draw before sampling its
  // camera. A degree of tolerance here would accept the empty scene.
  await expect(plot.locator(".fallback-ship")).toHaveCount(1, { timeout: 15_000 });
  await expect(plot).toHaveAttribute("data-webgl", renderer === "fallback" ? "unavailable" : "ready", { timeout: 15_000 });
  if (renderer === "webgl") {
    await expect(plot).toHaveAttribute("data-formation-units", "1", { timeout: 15_000 });
    await expect(plot).toHaveAttribute("data-formation-visible", "1", { timeout: 15_000 });
  }
  await expect(plot.locator(".plot-data-telemetry")).toContainText(`ELEVATION -${shipDepression}°`);
  return plot;
}

async function clearScenePoint(plot: Locator) {
  return plot.evaluate(root => {
    const frame = root.querySelector(".plot-framing-area")!.getBoundingClientRect();
    const rect = root.getBoundingClientRect();
    return { x: frame.left + frame.width * 0.48, y: rect.top + rect.height * 0.58 };
  });
}

async function cameraPose(plot: Locator) {
  return plot.evaluate(root => {
    const readout = root.querySelector(".plot-data-telemetry small")?.textContent;
    const match = readout?.match(/ELEVATION ([+-]?\d+)° · RANGE ([\d.]+)/);
    if (!match) throw new Error(`Missing camera telemetry: ${readout}`);
    const layer = root.querySelector(".plot-data-telemetry span")?.textContent?.replace("VIEW · ", "").toLowerCase();
    const heading = root.querySelector(".plot-data-telemetry strong")!.textContent;
    // The instrument reports the sightline angle. A higher camera looks farther down.
    return { layer, heading, range: Number(match[2]), depression: -Number(match[1]) };
  });
}

for (const renderer of ["webgl", "fallback"] as const) {
  test(`scrolling and pinching fly from the framed ship into Air and back in ${renderer}`, async ({ page }) => {
    test.setTimeout(75_000);
    const plot = await openShipPlot(page, renderer);
    const point = await clearScenePoint(plot);
    const initialHeading = (await cameraPose(plot)).heading;
    await plot.press("ArrowRight");
    const ship = await cameraPose(plot);
    expect(ship.heading).not.toBe(initialHeading);
    const cdp = await page.context().newCDPSession(page);
    const wheel = (deltaY: number, modifiers = 0) => cdp.send("Input.dispatchMouseEvent", {
      type: "mouseWheel", ...point, deltaX: 0, deltaY, modifiers,
    });
    const layerPath = plot.getByRole("group", { name: "Tactical plot view" });
    // A Surface/Air crossing must keep the presented scene alive, including
    // while both fingers are down. Observe both teardown and reinitialization.
    const rendererChanges = renderer === "webgl" ? await plot.evaluateHandle(root => {
      const changes: string[] = [];
      const observer = new MutationObserver(records => {
        for (const record of records) changes.push(`${record.attributeName} was ${record.oldValue}`);
      });
      observer.observe(root, { attributeFilter: ["data-webgl", "data-formation-units"], attributeOldValue: true });
      return () => { observer.disconnect(); return changes; };
    }) : null;

    const samples = [ship];
    for (let step = 0; step < 16 && samples.at(-1)?.layer !== "air"; step++) {
      await wheel(100);
      samples.push(await cameraPose(plot));
    }
    const overhead = samples[samples.length - 1];
    expect(overhead.layer).toBe("air");
    await expect(layerPath).toBeHidden();
    expect(overhead.range).toBeGreaterThan(ship.range);
    expect(overhead.depression).toBeGreaterThan(ship.depression);
    expect(overhead.heading).toBe(ship.heading);
    expect(new Set(samples.map(pose => pose.range)).size).toBeGreaterThan(2);
    for (let index = 1; index < samples.length; index++) {
      expect(samples[index].range).toBeGreaterThanOrEqual(samples[index - 1].range);
      expect(samples[index].depression).toBeGreaterThanOrEqual(samples[index - 1].depression);
    }
    for (let step = 1; step < samples.length; step++) await wheel(-100);
    await expect(plot).toHaveClass(/layer-surface/);
    const expectShipFraming = async () => {
      await expect.poll(async () => Math.abs((await cameraPose(plot)).range - ship.range)).toBeLessThan(0.3);
      await expect.poll(async () => Math.abs((await cameraPose(plot)).depression - ship.depression)).toBeLessThanOrEqual(1);
      await expect(plot).toHaveAttribute("data-hud-open", "none");
      await expect(plot).toHaveAttribute("data-plot-menu", "closed");
      await expect(layerPath).toBeHidden();
      if (renderer === "webgl") {
        await expect(plot).toHaveAttribute("data-rendered-layer", "surface");
        await expect(plot).toHaveAttribute("data-formation-visible", "1");
      } else {
        const hull = plot.locator(".fallback-ship").first();
        await expect(hull).toBeInViewport();
      }
    };
    await expectShipFraming();

    // Keep both contacts down across both crossings. Scene replacement must
    // preserve their identity and the direction reversal of this single pinch.
    // Desktop exercises a centered horizontal pinch. A phone also permits
    // moving the lower finger toward a stationary upper finger.
    const anchored = (page.viewportSize()?.width ?? 1000) <= 760;
    const fingers = (span: number) => anchored ? [
      { id: 1, x: point.x, y: point.y - 80 },
      { id: 2, x: point.x, y: point.y - 80 + 2 * span },
    ] : [
      { id: 1, x: point.x - span, y: point.y },
      { id: 2, x: point.x + span, y: point.y },
    ];
    let touchTime = Date.now() / 1000;
    const touch = (type: "touchStart" | "touchMove" | "touchEnd", points: ReturnType<typeof fingers>) => {
      touchTime += 0.06;
      return cdp.send("Input.dispatchTouchEvent", { type, touchPoints: points, timestamp: touchTime });
    };
    await touch("touchStart", fingers(80));
    for (const span of [64, 48, 34, 25]) await touch("touchMove", fingers(span));
    await expect(plot).toHaveClass(/layer-air/);
    expect((await cameraPose(plot)).range).toBeGreaterThan(ship.range);
    for (const span of [34, 48, 64, 80]) await touch("touchMove", fingers(span));
    await expect(plot).toHaveClass(/layer-surface/);
    await touch("touchEnd", []);
    await expectShipFraming();
    expect((await cameraPose(plot)).heading).toBe(ship.heading);

    // Chromium represents trackpad pinches as wheel input with the Control bit.
    // Physical Control is never pressed during this sequence.
    for (let step = 0; step < 12 && (await cameraPose(plot)).layer !== "air"; step++) await wheel(30, 2);
    await expect(plot).toHaveClass(/layer-air/);
    if (rendererChanges) {
      expect(await rendererChanges.evaluate(stop => stop())).toEqual([]);
      await rendererChanges.dispose();
    }
    await plot.press("f");
    await expectShipFraming();
    await plot.press("ArrowRight");
    const manualHeading = (await cameraPose(plot)).heading;
    await selectPlotLayer(page, "air");
    await expect.poll(async () => (await cameraPose(plot)).heading).toBe(manualHeading);
    await openPlotData(page);
    await plot.getByRole("button", { name: "Focus ship" }).click();
    await expect(plot).toHaveClass(/layer-surface/);
    await expectShipFraming();
    expect((await cameraPose(plot)).heading).toBe(initialHeading);

    await expect(layerPath).toBeHidden();
    await cdp.detach();
  });

  test(`one zoom route connects the submarine, ship, sky and stars in ${renderer}`, async ({ page }) => {
    test.setTimeout(100_000);
    const plot = await openShipPlot(page, renderer);
    await workspace(page, "FORCE DESIGN");
    await page.getByRole("button", { name: "Add one Air-independent patrol submarine", exact: true }).click();
    await workspace(page, "VISUALIZATION");
    await expect(plot.locator(".fallback-ship")).toHaveCount(2, { timeout: 15_000 });
    await expect.poll(async () => (await cameraPose(plot)).range).toBeGreaterThan(0);
    await plot.press("f");
    await expect.poll(async () => (await cameraPose(plot)).depression).toBe(shipDepression);
    const start = await cameraPose(plot);
    const point = await clearScenePoint(plot);
    const cdp = await page.context().newCDPSession(page);
    const wheel = (deltaY: number) => cdp.send("Input.dispatchMouseEvent", {
      type: "mouseWheel", ...point, deltaX: 0, deltaY,
    });
    const assertLayer = async (layer: string) => {
      await expect(plot).toHaveClass(new RegExp(`layer-${layer}`));
      if (renderer === "webgl") await expect(plot).toHaveAttribute("data-rendered-layer", layer);
    };
    // Zoom below the ship, then reverse out to space, collecting every layer
    // reached by ordinary mouse input. No layer buttons or modifiers are used.
    for (const [direction, route] of [[-1, ["subsurface"]], [1, ["surface", "air", "sky", "stars"]]] as const) {
      for (const layer of route) {
        for (let i = 0; i < 18 && (await cameraPose(plot)).layer !== layer; i++) await wheel(direction * 150);
        await assertLayer(layer);
        if (layer === "subsurface") {
          await expect(plot.locator(".fallback-ship")).toHaveCount(1);
          if (renderer === "webgl") await expect(plot).toHaveAttribute("data-formation-visible", "1");
        }
      }
    }
    await plot.press("f");
    await assertLayer("surface");
    await expect.poll(async () => (await cameraPose(plot)).range).toBeCloseTo(start.range, 0);

    // Keep the same two fingers on the original scene throughout the climb and
    // descent. Returning to their starting span must restore the original hull.
    const points = (halfSpan: number) => [
      { id: 13, x: point.x - halfSpan, y: point.y },
      { id: 41, x: point.x + halfSpan, y: point.y },
    ];
    const touch = (type: "touchStart" | "touchMove" | "touchEnd", halfSpan?: number) =>
      cdp.send("Input.dispatchTouchEvent", { type, touchPoints: halfSpan === undefined ? [] : points(halfSpan) });
    await touch("touchStart", 78);
    for (const span of [56, 40, 28, 18, 12, 8]) await touch("touchMove", span);
    await assertLayer("stars");
    for (const span of [12, 18, 28, 40, 56, 78]) await touch("touchMove", span);
    await assertLayer("surface");
    for (const span of [99, 116, 137]) await touch("touchMove", span);
    await assertLayer("subsurface");
    for (const span of [116, 99, 78]) await touch("touchMove", span);
    await assertLayer("surface");
    await touch("touchEnd");
    await expect.poll(async () => (await cameraPose(plot)).range).toBeCloseTo(start.range, 0);
    expect((await cameraPose(plot)).heading).toBe(start.heading);
    await expect(plot).toHaveAttribute("data-hud-open", "none");

    // A player can enter at a preset and immediately take the same route.
    await selectPlotLayer(page, "stars");
    for (let i = 0; i < 25 && (await cameraPose(plot)).layer !== "surface"; i++) await wheel(-150);
    await assertLayer("surface");
    await cdp.detach();
  });

  test(`first hull framing, manual orbit and refocus survive view changes in ${renderer}`, async ({ page }) => {
    test.setTimeout(60000);
    const plot = await openShipPlot(page, renderer);
    const readout = plot.locator(".plot-data-telemetry");
    const framed = await readout.textContent();
    if (renderer === "fallback") {
      await expect.poll(() => plot.evaluate(root => {
        const ship = root.querySelector(".fallback-ship")!.getBoundingClientRect();
        const safe = root.querySelector(".plot-framing-area")!.getBoundingClientRect();
        return Math.abs(ship.x + ship.width / 2 - safe.x - safe.width / 2);
      })).toBeLessThan(3);
    }
    await plot.press("ArrowRight");
    const manual = await readout.textContent();
    expect(manual).not.toBe(framed);
    await workspace(page, "FORCE DESIGN");
    await page.getByRole("button", { name: "Add one Multi-role frigate", exact: true }).click();
    await workspace(page, "VISUALIZATION");
    await expect(plot.locator(".fallback-ship")).toHaveCount(2, { timeout: 15_000 });
    const layers = plot.getByRole("group", { name: "Tactical plot view" });
    await expect(layers).toBeHidden();
    await selectPlotLayer(page, "sky");
    await selectPlotLayer(page, "surface");
    await expect(readout).toHaveText(manual!);
    await openPlotData(page);
    await plot.getByRole("button", { name: "Focus ship" }).click();
    await expect(readout).toHaveText(framed!);
    await expect(layers).toBeHidden();
    await expect(plot).toBeFocused();
    await plot.press("ArrowRight");
    await plot.press("f");
    await expect(readout).toHaveText(framed!);

    // Send native input over clear water on the unobstructed part of the scene.
    const point = await clearScenePoint(plot);
    await plot.press("ArrowRight");
    await page.mouse.dblclick(point.x, point.y);
    await expect(readout).toHaveText(framed!);
    await plot.press("ArrowRight");
    const cdp = await page.context().newCDPSession(page);
    // Software rendering can delay successive automation commands. Preserve the
    // device timestamps of two quick taps while dispatching real browser input.
    const startTime = Date.now() / 1000;
    for (const delay of [0, 0.15]) {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ ...point, id: 1 }], timestamp: startTime + delay });
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [], timestamp: startTime + delay + 0.04 });
    }
    await expect(readout).toHaveText(framed!);

    await page.mouse.move(point.x, point.y);
    await page.keyboard.down("Shift");
    await page.mouse.wheel(0, -100);
    await page.keyboard.up("Shift");
    await expect(plot).toHaveClass(/layer-air/);
    const contacts = (span: number, firstDy: number, secondDy = firstDy) => [
      { id: 1, x: point.x - span, y: point.y + firstDy },
      { id: 2, x: point.x + span, y: point.y + secondDy },
    ];
    const touch = (type: "touchStart" | "touchMove" | "touchEnd", points: ReturnType<typeof contacts>) =>
      cdp.send("Input.dispatchTouchEvent", { type, touchPoints: points });
    await touch("touchStart", contacts(24, 0));
    await touch("touchMove", contacts(19, 59, 89));
    await touch("touchEnd", []);
    await expect(plot).toHaveClass(/layer-air/); // A twist also keeps the current layer.
    await touch("touchStart", contacts(24, 0));
    await touch("touchMove", contacts(24, 36));
    await touch("touchMove", contacts(24, 74));
    await touch("touchEnd", []);
    await expect(plot).toHaveClass(/layer-surface/);

    // Real touchscreens can report each finger on a different frame. The first
    // finger lifts at its destination while the other is still catching up.
    await touch("touchStart", contacts(24, 0));
    await touch("touchMove", contacts(24, -36, 0));
    await touch("touchMove", contacts(24, -74, -42));
    await touch("touchEnd", [contacts(24, -74)[0]]);
    await expect(plot).toHaveClass(/layer-surface/);
    await touch("touchMove", [contacts(24, -74)[1]]);
    await touch("touchEnd", []);
    await expect(plot).toHaveClass(/layer-air/);
    await plot.press("PageDown");
    await expect(plot).toHaveClass(/layer-surface/);
    await expect(layers).toBeHidden();
    await cdp.detach();

    if (renderer === "fallback") {
      // Advance display time explicitly so a slow or backgrounded runner cannot
      // skip from the first camera frame straight to its final destination.
      await openPlotData(page);
      await page.clock.install({ time: new Date("2029-08-17T12:00:00Z") });
      await page.clock.pauseAt(new Date("2029-08-17T12:00:02Z"));
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await expect(plot).toHaveAttribute("data-render-scheduling", "animated");
      await layers.getByRole("button", { name: "sky", exact: true }).press("Enter");
      await expect(plot).toHaveClass(/layer-sky/);
      await page.clock.runFor(190);
      const intermediate = await readout.textContent();
      const elevation = Number(intermediate?.match(/ELEVATION ([+-]?\d+)/)?.[1]);
      expect(elevation).toBeGreaterThan(-shipDepression);
      expect(elevation).toBeLessThan(15);
      await plot.press("ArrowLeft");
      const stopped = await readout.textContent();
      await page.clock.runFor(750);
      await expect(readout).toHaveText(stopped!);
    }
  });
}
test("a retained canvas skips hidden hull projections and restores control through context loss", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop-chromium", "The same renderer handles compact views.");
  test.setTimeout(120_000);
  const plot = await openShipPlot(page, "webgl");
  const fallback = plot.locator(".fallback-scene > .fallback-layers");
  const hull = fallback.locator(".fallback-ship");
  const canvas = plot.locator(":scope > canvas");
  await expect(fallback).toHaveCSS("display", "none");
  const initial = await hull.elementHandle();
  const pose = await hull.getAttribute("style");
  await selectPlotLayer(page, "stars");
  await expect(plot).toHaveAttribute("data-rendered-layer", "stars", {timeout: 15_000});
  await selectPlotLayer(page, "surface");
  await expect(plot).toHaveAttribute("data-rendered-layer", "surface", {timeout: 15_000});
  await expect(hull).toHaveCount(1);
  expect(await hull.evaluate((el, before) => el === before, initial)).toBe(true);
  expect(await hull.getAttribute("style")).toBe(pose);

  const extension = await canvas.evaluateHandle(el => {
    const context = (el as HTMLCanvasElement).getContext("webgl2");
    const extension = context?.getExtension("WEBGL_lose_context");
    if (!extension) throw new Error("Missing WEBGL_lose_context");
    extension.loseContext();
    return extension;
  });
  await expect(plot).toHaveAttribute("data-webgl", "unavailable");
  await expect(hull).toBeVisible();
  const position = await hull.getAttribute("style");
  await plot.press("ArrowRight");
  await expect.poll(() => hull.getAttribute("style")).not.toBe(position);
  await extension.evaluate(ext => ext.restoreContext());
  await expect(plot).toHaveAttribute("data-webgl", "ready", {timeout: 30_000});
  await expect(fallback).toHaveCSS("display", "none");
  await expect(canvas).toHaveCount(1);
  await expect(plot).toHaveAttribute("data-formation-visible", "1");
  await extension.dispose();
  await initial.dispose();
});

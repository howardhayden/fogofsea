import { test, expect, type Page } from "@playwright/test";
import { openPlotData, selectPlotLayer } from "./helpers/plot";

test.use({ hasTouch: true });

async function workspace(page: Page, view: string) {
  if ((page.viewportSize()?.width ?? 1000) > 760) return;
  await page.locator(".mobile-disclosure summary").click();
  await page.getByRole("button", { name: view, exact: true }).click();
}

for (const renderer of ["webgl", "fallback"] as const) {
  test(`first hull framing, manual orbit and refocus survive view changes in ${renderer}`, async ({ page }) => {
    test.setTimeout(60000);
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
    const readout = plot.locator(".plot-data-telemetry");
    await expect(plot).toHaveAttribute("data-webgl", renderer === "fallback" ? "unavailable" : "ready");
    await expect(readout).toContainText("ELEVATION -19°");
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
    await expect(plot.locator(".fallback-ship")).toHaveCount(2);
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
    const point = await plot.evaluate(root => {
      const frame = root.querySelector(".plot-framing-area")!.getBoundingClientRect();
      const rect = root.getBoundingClientRect();
      return { x: frame.left + frame.width * 0.48, y: rect.top + rect.height * 0.58 };
    });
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
    await touch("touchMove", contacts(58, 60));
    await touch("touchEnd", []);
    await expect(plot).toHaveClass(/layer-air/); // A pinch keeps the current layer.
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
      expect(elevation).toBeGreaterThan(-19);
      expect(elevation).toBeLessThan(15);
      await plot.press("ArrowLeft");
      const stopped = await readout.textContent();
      await page.clock.runFor(750);
      await expect(readout).toHaveText(stopped!);
    }
  });
}

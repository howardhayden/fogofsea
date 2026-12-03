import { test, expect, type Page } from "@playwright/test";

async function workspace(page: Page, view: string) {
  if ((page.viewportSize()?.width ?? 1000) > 760) return;
  await page.locator(".mobile-disclosure summary").click();
  await page.getByRole("button", { name: view, exact: true }).click();
}

for (const renderer of ["webgl", "fallback"] as const) {
  test(`first hull framing, manual orbit and refocus survive view changes in ${renderer}`, async ({ page }) => {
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
      const offset = await plot.evaluate(root => {
        const ship = root.querySelector(".fallback-ship")!.getBoundingClientRect();
        const safe = root.querySelector(".plot-framing-area")!.getBoundingClientRect();
        return Math.abs(ship.x + ship.width / 2 - safe.x - safe.width / 2);
      });
      expect(offset).toBeLessThan(3);
    }
    await plot.press("ArrowRight");
    const manual = await readout.textContent();
    expect(manual).not.toBe(framed);
    await workspace(page, "FORCE DESIGN");
    await page.getByRole("button", { name: "Add one Multi-role frigate", exact: true }).click();
    await workspace(page, "VISUALIZATION");
    await expect(plot.locator(".fallback-ship")).toHaveCount(2);
    const layers = plot.getByRole("group", { name: "Tactical plot view" });
    await layers.getByRole("button", { name: "sky", exact: true }).click();
    await layers.getByRole("button", { name: "surface", exact: true }).click();
    await expect(readout).toHaveText(manual!);
    await plot.getByRole("button", { name: "Focus ship" }).click();
    await expect(readout).toHaveText(framed!);

    if (renderer === "fallback") {
      // Advance display time explicitly so a slow or backgrounded runner cannot
      // skip from the first camera frame straight to its final destination.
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

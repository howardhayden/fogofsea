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
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await expect(plot).toHaveAttribute("data-render-scheduling", "animated");
      // Capture an intermediate frame and interrupt within that very frame,
      // independent of the test driver's round-trip latency on a busy runner.
      const stopped = await plot.evaluate(async root => {
        const pose = root.querySelector(".plot-data-telemetry")!;
        return new Promise<string>((resolve, reject) => {
          const timeout = setTimeout(() => { observer.disconnect(); reject(new Error("No intermediate camera frame")); }, 5000);
          const observer = new MutationObserver(() => {
            const elevation = Number(pose.textContent?.match(/ELEVATION ([+-]?\d+)/)?.[1]);
            if (elevation <= -18 || elevation >= 15) return;
            observer.disconnect();
            clearTimeout(timeout);
            root.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
            requestAnimationFrame(() => resolve(pose.textContent ?? ""));
          });
          observer.observe(pose, { subtree: true, characterData: true, childList: true });
          Array.from(root.querySelectorAll<HTMLButtonElement>(".depth-control button"))
            .find(button => button.textContent === "sky")!.click();
        });
      });
      await page.waitForTimeout(650);
      await expect(readout).toHaveText(stopped);
    }
  });
}

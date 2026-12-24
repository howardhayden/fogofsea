import { expect, test } from "@playwright/test";

test("the local Rust engine runs Sea trials and a shared match without saving", async ({page}, info) => {
  test.skip(info.project.name !== "desktop-chromium", "One browser engine check covers the shared module.");
  test.setTimeout(150_000);
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.addInitScript(() => {
    WebAssembly.Instance = new Proxy(WebAssembly.Instance, {
      construct(target, args) {
        const result = Reflect.construct(target, args) as WebAssembly.Instance;
        const api = result.exports;
        if (typeof api.sea_abi === "function" && api.sea_abi() === 1) {
          document.documentElement.dataset.engineExports = Object.keys(api).join(" ");
        }
        return result;
      },
    });
  });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-engine-exports", /sea_abi/);
  const exports = await page.locator("html").getAttribute("data-engine-exports");
  for (const fn of ["ocean_step", "stars_select", "decision_resolve", "race_advance", "fleet_clearance"]) {
    expect(exports?.split(" ")).toContain(fn);
  }
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.setViewportSize({width: 820,height: 540});
  const button = (name: string) => page.getByRole("button", {name, exact:true});
  await button("Sea trials").click();
  const canvas = page.locator(".trials .battlefield-canvas");
  await expect(canvas).toHaveAttribute("data-rendered-layer", "surface", {timeout:30_000});
  await page.locator(".trial-layers button").filter({hasText:/^stars$/i}).click({timeout:30_000});
  await expect(canvas).toHaveAttribute("data-rendered-layer", "stars", {timeout:30_000});
  await expect(canvas).toHaveAttribute("data-webgl", "ready");
  await expect(page.getByLabel("Sky painting")).toBeVisible();
  await button("Back to title").click();
  await expect(button("Sea trials")).toBeFocused();
  await button("Two players").click();
  await button("Start match").click();
  await expect(page.locator(".live-match")).toHaveAttribute("data-live", "active", {timeout:30_000});
  await page.keyboard.press("a");
  await page.keyboard.press("j");
  await expect(button("Blue Frigate to North")).toHaveAttribute("aria-pressed","true");
  await expect(button("Gold Frigate to North")).toHaveAttribute("aria-pressed","true");
  await page.keyboard.press("Escape");
  await page.getByRole("dialog", {name:"Leave this match?"}).getByRole("button", {name:"Leave match", exact:true}).click();
  await expect(button("Two players")).toBeFocused();
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
  expect(errors).toEqual([]);
});

test("shared matches keep both fleets in view and follow live orders without WebGL", async ({page}, info) => {
  test.skip(info.project.name !== "mobile-chromium", "The same match rotates between portrait and landscape.");
  test.setTimeout(60_000);
  await page.addInitScript(() => {
    const canvas = HTMLCanvasElement.prototype;
    canvas.getContext = new Proxy(canvas.getContext, {
      apply(target, element, args) {
        return String(args[0]).includes("webgl") ? null : Reflect.apply(target, element, args);
      },
    });
  });
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  const button = (name: string) => page.getByRole("button", { name, exact: true });
  await button("Two players").click();
  await button("Start match").click();
  await expect(page.locator(".live-match")).toHaveAttribute("data-live", "active", { timeout: 30_000 });
  await expect(page.locator(".live-scene .battlefield-canvas")).toHaveAttribute("data-webgl", "unavailable");
  const visibleFleet = () => page.locator(".live-match").evaluate(match => {
    const panel = (name: string) => match.querySelector(name)!.getBoundingClientRect();
    const top = Math.max(panel(".live-header").bottom, panel(".live-center").bottom);
    const bottom = panel(".live-orders").top;
    return [...match.querySelectorAll(".fallback-ship")].filter(ship => {
      const r = ship.getBoundingClientRect();
      return r.width > 0 && r.left >= 0 && r.right <= innerWidth && r.top >= top && r.bottom <= bottom
        && getComputedStyle(ship).visibility === "visible";
    }).length;
  });
  await expect.poll(visibleFleet).toBe(6);
  await page.setViewportSize({ width: 667, height: 375 });
  await expect.poll(visibleFleet).toBe(6);
  const center = (kind: string, side: number) =>
    page.locator(`.live-scene .fallback-${kind}[data-side="${side}"]`).evaluate(ship => {
      const r = ship.getBoundingClientRect();
      return r.top + r.height / 2;
    });
  const blue = await center("multirole-frigate", 0);
  const gold = await center("multirole-frigate", 1);
  await page.keyboard.press("a");
  await button("Gold Frigate to South").click();
  await expect.poll(() => center("multirole-frigate", 0)).toBeLessThan(blue - 3);
  await expect.poll(() => center("multirole-frigate", 1)).toBeGreaterThan(gold + 3);
  await expect.poll(async () => Math.abs(await center("multirole-frigate", 0) -
    await center("stealth-littoral-corvette", 0)), { timeout: 15_000 }).toBeLessThan(.5);
  await expect.poll(async () => Math.abs(await center("multirole-frigate", 1) -
    await center("undersea-systems-tender", 1)), { timeout: 15_000 }).toBeLessThan(.5);
  await expect.poll(visibleFleet).toBe(6);
});

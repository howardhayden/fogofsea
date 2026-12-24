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

import { expect, type Page } from "@playwright/test";

export async function openPlotMenu(page: Page) {
  // Match the lazy plot startup window used by the main session helpers.
  await expect(page.locator(".battlefield-canvas")).toBeVisible({timeout: 15_000});
  // Pixel captures temporarily hide the HUD. Use the responsive layout to
  // identify its opener, then wait for that control to be usable again.
  if (!await page.evaluate(() => window.matchMedia("(max-width: 760px)").matches)) return;
  const menu = page.locator(".mobile-plot-menu");
  await expect(menu).toBeVisible();
  if (await menu.getAttribute("aria-expanded") !== "true") await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
}

export async function openPlotData(page: Page) {
  await openPlotMenu(page);
  const plot = page.locator(".battlefield-canvas");
  const trigger = plot.locator(".plot-data-readout > summary");
  // Compact readouts are mutually exclusive. Return from an open detail first.
  const otherReadout = plot.locator(".sky-readout[data-expanded='true'] > button, .legend[open] > summary, .environment-readout[open] > summary");
  if (!await trigger.isVisible() && await otherReadout.isVisible()) await otherReadout.click();
  if (await plot.locator(".plot-data-readout").getAttribute("open") === null) {
    await trigger.click();
  }
  await expect(plot.locator(".depth-control")).toBeVisible();
}

export async function closePlotData(page: Page) {
  const menu = page.locator(".mobile-plot-menu");
  if (await menu.isVisible() && await menu.getAttribute("aria-expanded") === "true") {
    await menu.click();
  } else {
    const trigger = page.locator(".plot-data-readout[open] > summary");
    if (await trigger.isVisible()) await trigger.click();
  }
}

export async function selectPlotLayer(page: Page, layer: string, { keepOpen = false } = {}) {
  await openPlotData(page);
  await page.locator(".depth-control").getByRole("button", { name: layer, exact: true }).click();
  const plot = page.locator(`.battlefield-canvas.layer-${layer}`);
  await expect(plot).toBeVisible();
  if (keepOpen) await openPlotData(page);
  return plot;
}

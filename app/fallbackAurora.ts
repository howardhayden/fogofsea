/** Draw a band once. Its slow drift uses the existing reduced-motion-aware CSS.
 * Scallops share a bright hem while tufts of unequal rays lift off the folds. */
export function drawFallbackCurtain(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;
  const brush = canvas.getContext("2d");
  if (!brush) return;
  const phase = Number(canvas.dataset.phase);
  const color = canvas.dataset.color!;
  const accent = canvas.dataset.accent!;
  const lower = canvas.dataset.lower!;
  const width = 800, height = 140;
  canvas.width = width;
  canvas.height = height;
  const hem = (u: number) => 81 + 16 * Math.sin(u * 9 + phase)
    + 13 * Math.sin(u * 18 + 2.2 * Math.sin(u * 6 + phase)) + 5 * Math.sin(u * 31 - phase);
  const points = Array.from({ length: width + 1 }, (_, x) => hem(x / width));
  const rgb = (hex: string, alpha: number) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${alpha})`;
  for (let x = 0; x < width; x += 2) {
    const u = x / width, y = points[x];
    const opening = .35 + .65 * (.5 + .5 * Math.sin(u * 13 + phase));
    const fold = u + Math.sin(u * 12 + phase) * .017;
    const rhythm = .5 + .5 * Math.sin(fold * 150 + 2.6 * Math.sin(fold * 41 + phase));
    const tufts = rhythm ** 3 * (.47 + .53 * (.5 + .5 * Math.sin(fold * 431 + phase)));
    const reach = (23 + 47 * tufts + 12 * Math.sin(fold * 29 + phase)) * opening;
    const lean = (Math.cos(fold * 15 + phase) * 13 - 7) * reach / 65;
    const stroke = brush.createLinearGradient(x, y - reach, x, y + 6);
    stroke.addColorStop(0, rgb(accent, 0));
    stroke.addColorStop(.30, rgb(accent, .08 + tufts * .17));
    stroke.addColorStop(.68, rgb(color, .22 + tufts * .33));
    stroke.addColorStop(.92, rgb(color, .48 + opening * .34));
    stroke.addColorStop(1, rgb(lower, 0));
    brush.strokeStyle = stroke;
    brush.lineWidth = 2.8;
    brush.beginPath();
    brush.moveTo(x + lean, y - reach);
    brush.quadraticCurveTo(x + lean * .17, y - reach * .34, x, y + 6);
    brush.stroke();
  }
  for (const [weight, tint, alpha] of [[7, color, .15], [3.5, color, .51], [1.4, lower, .78]] as const) {
    brush.beginPath();
    brush.moveTo(0, points[0]);
    for (let x = 2; x <= width; x += 2) brush.lineTo(x, points[x]);
    brush.strokeStyle = rgb(tint, alpha);
    brush.lineWidth = weight;
    brush.stroke();
  }
}

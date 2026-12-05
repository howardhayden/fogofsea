/** The luminous foot doubles back on itself in perspective. Each painted
 * column springs from its own point on that curve, including in the overlap. */
export function drawFallbackCurtain(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;
  const brush = canvas.getContext("2d");
  if (!brush) return;
  const phase = Number(canvas.dataset.phase);
  const color = canvas.dataset.color!;
  const accent = canvas.dataset.accent!;
  const lower = canvas.dataset.lower!;
  const width = 1024;
  const height = 220;
  canvas.width = width;
  canvas.height = height;

  const rgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  };
  const hash = (cell: number) => {
    const value = Math.sin(cell * 127.1 + phase * 13.7) * 4375.54;
    return value - Math.floor(value);
  };
  const foot = (u: number) => {
    const bend = (u - (.5 + .07 * Math.cos(phase))) / .115;
    const curl = Math.exp(-bend * bend);
    const x = width * (u - .096 * Math.sin(2.6 * bend) * curl);
    const y = 139 + 23 * Math.sin(u * 9.1 + phase) + 12 * Math.sin(u * 20 + phase * .4)
      + 7 * Math.sin(u * 30 + 1.8 * Math.sin(u * 11 + phase)) - 23 * Math.cos(2.2 * bend) * curl;
    return { x, y };
  };

  // A short, broad afterglow and individual long rays occupy the same arc.
  // The two passes give the hem a little volume without baking a solid sheet.
  const samples = 620;
  for (let pass = 0; pass < 2; pass++) {
    for (let cell = 0; cell <= samples; cell++) {
      const u = (cell + .55 * hash(cell)) / samples;
      const { x, y } = foot(u);
      const packet = .5 + .5 * Math.sin(21.6 * u + 1.7 * Math.sin(u * 9 + phase));
      const opening = .35 + .65 * (.5 + .5 * Math.sin(13 * u + phase));
      const intensity = hash(cell + 127) ** 2;
      const reach = pass === 0 ? 11 + 16 * packet
        : 18 + 56 * packet + 59 * intensity * (.3 + .7 * packet) + 12 * Math.sin(29 * u + phase);
      const lean = (.08 * Math.sin(18 * u + phase) - .035) * reach;
      const shaft = brush.createLinearGradient(x, y - reach, x, y + 4);
      shaft.addColorStop(0, rgba(accent, 0));
      shaft.addColorStop(.28, rgba(accent, pass === 0 ? .015 : (.035 + .20 * intensity) * opening));
      shaft.addColorStop(.72, rgba(color, pass === 0 ? .18 : (.09 + .41 * intensity) * opening));
      shaft.addColorStop(.93, rgba(color, pass === 0 ? .36 : (.23 + .49 * intensity) * opening));
      shaft.addColorStop(1, rgba(color, 0));
      brush.strokeStyle = shaft;
      brush.lineWidth = pass === 0 ? 5.7 : .65 + 2.25 * hash(cell + 83) ** 2;
      brush.beginPath();
      brush.moveTo(x + lean, y - reach);
      brush.quadraticCurveTo(x + lean * .22, y - reach * .33, x, y + 4);
      brush.stroke();
    }
  }

  const pearl = brush.createLinearGradient(0, 0, width, 0);
  const turning = .48 + .10 * Math.cos(phase);
  pearl.addColorStop(0, rgba(color, .86));
  pearl.addColorStop(turning - .08, rgba(color, .88));
  pearl.addColorStop(turning, rgba(lower, .96));
  pearl.addColorStop(turning + .07, rgba(color, .88));
  pearl.addColorStop(1, rgba(color, .86));
  for (const [weight, tint] of [[10, rgba(color, .14)], [4.5, rgba(color, .48)], [1.85, pearl]] as const) {
    brush.beginPath();
    for (let n = 0; n <= samples; n++) {
      const point = foot(n / samples);
      if (n === 0) brush.moveTo(point.x, point.y);
      else brush.lineTo(point.x, point.y);
    }
    brush.strokeStyle = tint;
    brush.lineWidth = weight;
    brush.stroke();
  }
}

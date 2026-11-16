// Geometry shared by the figure drawings. Arrowheads are drawn as polygons
// because an SVG <marker> stops painting when the <svg> that defines it is
// hidden, and each figure hides one of its two layouts.

type Dir = "r" | "l" | "u" | "d";

/** Points of an arrowhead whose tip is at (x, y). */
export const head = (x: number, y: number, dir: Dir, size = 7) => {
  const half = size * 0.5;
  const base: Record<Dir, [number, number][]> = {
    r: [
      [x - size, y - half],
      [x - size, y + half],
    ],
    l: [
      [x + size, y - half],
      [x + size, y + half],
    ],
    d: [
      [x - half, y - size],
      [x + half, y - size],
    ],
    u: [
      [x - half, y + size],
      [x + half, y + size],
    ],
  };
  return [[x, y], ...base[dir]].map((p) => p.join(",")).join(" ");
};

/** A bar from its baseline x0 to its value x1: square at x0, rounded at x1. */
export const bar = (x0: number, x1: number, y: number, h: number, r = 2) => {
  const dir = Math.sign(x1 - x0) || 1;
  const rr = Math.min(r, Math.abs(x1 - x0));
  const inner = x1 - dir * rr;
  return `M${x0} ${y}H${inner}Q${x1} ${y} ${x1} ${y + rr}V${y + h - rr}Q${x1} ${y + h} ${inner} ${y + h}H${x0}Z`;
};

/** Split a label into two lines at the space nearest its middle. */
export const twoLines = (label: string): [string, string] => {
  const spaces = [...label.matchAll(/ /g)].map((m) => m.index);
  const mid = label.length / 2;
  const at = spaces.reduce((best, i) =>
    Math.abs(i - mid) < Math.abs(best - mid) ? i : best,
  );
  return [label.slice(0, at), label.slice(at + 1)];
};

/** A 3 x 3 cube face, 18 units square, with its top-left corner at (x, y). */
export const cubeFace = (x: number, y: number) =>
  `M${x} ${y}h18v18h-18zM${x + 6} ${y}v18M${x + 12} ${y}v18M${x} ${y + 6}h18M${x} ${y + 12}h18`;

export const formatNumber = (n: number) =>
  n.toLocaleString("en-US").replace("-", "−");

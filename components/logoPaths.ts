/**
 * NOMU logo — centerline geometry traced from the brand mark (1080px artboard).
 * Monoline, stroke 14px, butt caps. Shared by the SVG logo and the 3D neon tubes.
 */
export const LOGO_STROKE = 14;
export const LOGO_VIEWBOX = "341 397 396 294";
export const LOGO_CENTER = { x: 539, y: 544 };

export const LOGO_SVG_PATHS = [
  // n
  "M355 526 V462 A58 58 0 0 1 471 462 V526",
  // o (stadium)
  "M551.5 404 H665.5 A57.5 57.5 0 0 1 665.5 519 H551.5 A57.5 57.5 0 0 1 551.5 404 Z",
  // m — first hump + left leg
  "M355 684 V620 A58 58 0 0 1 471 620 V684",
  // m — second hump
  "M471 620 A58 58 0 0 1 587 620 V684",
  // u
  "M610 559 V627 A56.5 56.5 0 0 0 723 627 V559",
];

type P = [number, number];

const line = (a: P, b: P, n = 12): P[] =>
  Array.from({ length: n + 1 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);

/** Arc in image coords (y down): point = (cx + r cosθ, cy − r sinθ). */
const arc = (cx: number, cy: number, r: number, from: number, to: number, n = 40): P[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = from + ((to - from) * i) / n;
    return [cx + r * Math.cos(t), cy - r * Math.sin(t)];
  });

const join = (...parts: P[][]): P[] => parts.reduce<P[]>((acc, p) => (acc.length ? acc.concat(p.slice(1)) : p), []);

const PI = Math.PI;

/** Polylines for each stroke; `closed` marks the stadium "o". */
export const LOGO_STROKES: { pts: P[]; closed?: boolean }[] = [
  { pts: join(line([355, 526], [355, 462]), arc(413, 462, 58, PI, 0), line([471, 462], [471, 526])) },
  {
    pts: join(
      line([551.5, 404], [665.5, 404]),
      arc(665.5, 461.5, 57.5, PI / 2, -PI / 2),
      line([665.5, 519], [551.5, 519]),
      arc(551.5, 461.5, 57.5, -PI / 2, -1.5 * PI),
    ),
    closed: true,
  },
  { pts: join(line([355, 684], [355, 620]), arc(413, 620, 58, PI, 0), line([471, 620], [471, 684])) },
  { pts: join(arc(529, 620, 58, PI, 0), line([587, 620], [587, 684])) },
  { pts: join(line([610, 559], [610, 627]), arc(666.5, 627, 56.5, PI, 2 * PI), line([723, 627], [723, 559])) },
];

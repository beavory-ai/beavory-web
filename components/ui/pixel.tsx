/** Static pixel graphics on the hero vortex's 8px grid. Deterministic, so server and client render the same. */

export const CELL = 8;

// 4x4 Bayer matrix for ordered dithering.
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/** A band that dithers from `from` (top) to `to` (bottom); the pattern repeats every 4 cells across. */
export function Dither({ id, from, to, rows = 8 }: { id: string; from: string; to: string; rows?: number }) {
  const cells: { x: number; y: number }[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < 4; x++) {
      if ((BAYER[y % 4][x] + 0.5) / 16 < (y + 0.5) / rows) cells.push({ x, y });
    }
  }
  return (
    <svg aria-hidden className="block w-full" height={rows * CELL} shapeRendering="crispEdges" style={{ background: from }}>
      <defs>
        <pattern id={id} width={4 * CELL} height={rows * CELL} patternUnits="userSpaceOnUse">
          {cells.map((c) => (
            <rect key={`${c.x}-${c.y}`} x={c.x * CELL} y={c.y * CELL} width={CELL} height={CELL} fill={to} />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

const PLANTS = [
  [122, 500, 18],
  [636, 292, 16],
  [152, 128, 14],
  [790, 128, 13],
  [868, 174, 13],
  [912, 252, 13],
  [920, 362, 13],
  [884, 458, 13],
  [822, 522, 13],
] as const;

const STOOLS = [
  [628, 362],
  [584, 381],
  [508, 502],
  [494, 544],
] as const;

function Plant({ x, y, radius }: { x: number; y: number; radius: number }) {
  return (
    <g className="fill-leaf opacity-60">
      {[0, 60, 120, 180, 240, 300].map((turn) => (
        <ellipse key={turn} cx={radius * 0.55} rx={radius * 0.55} ry={radius * 0.34} transform={`translate(${x} ${y}) rotate(${turn})`} />
      ))}
    </g>
  );
}

export function FloorFurniture() {
  return (
    <>
      <path
        d="M414,286 h70 a20,20 0 0 1 20,20 v108 a20,20 0 0 1 -20,20 h-70 v-30 h54 v-88 h-54 Z"
        strokeWidth="2"
        className="fill-bloom-tint stroke-edge"
      />
      <path
        d="M168,562 C168,422 408,422 408,562 L372,562 C372,470 204,470 204,562 Z"
        strokeWidth="2"
        className="fill-bloom-tint stroke-edge"
      />
      <path
        d="M664,380 C566,388 516,462 514,568 L556,568 C558,488 592,430 664,422 Z"
        strokeWidth="3"
        className="fill-amber-tint stroke-amber"
      />
      {STOOLS.map(([x, y]) => (
        <circle key={`${x}:${y}`} cx={x} cy={y} r="11" strokeWidth="2" className="fill-tint stroke-edge" />
      ))}
      {PLANTS.map(([x, y, radius]) => (
        <Plant key={`${x}:${y}`} x={x} y={y} radius={radius} />
      ))}
    </>
  );
}

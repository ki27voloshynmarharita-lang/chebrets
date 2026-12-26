const LEAF_ROWS = [
  { y: 150, size: 25 },
  { y: 118, size: 23 },
  { y: 88, size: 20 },
  { y: 62, size: 16 },
];

const FLOWERS = [
  { x: 60, y: 14, radius: 8 },
  { x: 48, y: 24, radius: 7 },
  { x: 72, y: 24, radius: 7 },
  { x: 52, y: 38, radius: 6 },
  { x: 68, y: 38, radius: 6 },
];

export function Sprig({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 200" aria-hidden="true" className={className}>
      <path d="M60 196 C57 150 63 90 60 30" fill="none" stroke="var(--color-leaf)" strokeWidth="4" strokeLinecap="round" />
      <g fill="var(--color-leaf)">
        {LEAF_ROWS.flatMap(({ y, size }) =>
          [-1, 1].map((side) => (
            <ellipse
              key={`${y}:${side}`}
              cx={60 + side * size}
              cy={y}
              rx={size * 0.85}
              ry={size * 0.36}
              transform={`rotate(${side * -30} ${60 + side * size} ${y})`}
            />
          )),
        )}
      </g>
      <g fill="currentColor">
        {FLOWERS.map(({ x, y, radius }) => (
          <circle key={`${x}:${y}`} cx={x} cy={y} r={radius} />
        ))}
      </g>
    </svg>
  );
}

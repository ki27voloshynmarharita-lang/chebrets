const CHAIR_STEP = 20;
const MAX_SIDE_CHAIRS = 5;

function chairsAlong(count: number, width: number): number[] {
  const start = (width - (count - 1) * CHAIR_STEP) / 2;

  return Array.from({ length: count }, (_, index) => start + index * CHAIR_STEP);
}

export function TableGlyph({ seats }: { seats: number }) {
  const topCount = Math.min(Math.ceil(seats / 2), MAX_SIDE_CHAIRS);
  const bottomCount = Math.min(Math.floor(seats / 2), MAX_SIDE_CHAIRS);
  const width = Math.max(topCount * CHAIR_STEP + 12, 44);

  return (
    <svg viewBox={`0 0 ${width} 64`} aria-hidden="true" className="h-14 max-w-full">
      <g fill="var(--color-bloom)">
        {chairsAlong(topCount, width).map((x) => (
          <circle key={`top-${x}`} cx={x} cy="9" r="7" />
        ))}
        {chairsAlong(bottomCount, width).map((x) => (
          <circle key={`bottom-${x}`} cx={x} cy="55" r="7" />
        ))}
      </g>
      <rect x="3" y="15" width={width - 6} height="34" rx="9" fill="var(--color-leaf)" />
    </svg>
  );
}

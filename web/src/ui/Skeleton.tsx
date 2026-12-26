interface SkeletonProps {
  label: string;
  rows?: number;
  rowClass?: string;
}

export function Skeleton({ label, rows = 4, rowClass = "h-24" }: SkeletonProps) {
  return (
    <div role="status" className="grid gap-4">
      <span className="sr-only">{label}</span>
      {Array.from({ length: rows }, (_, row) => (
        <div key={`row-${row}`} className={`animate-shimmer rounded-2xl bg-tint ${rowClass}`} />
      ))}
    </div>
  );
}

import type { ReactNode } from "react";

const TONES = {
  plain: "bg-tint text-ink",
  leaf: "bg-leaf-tint text-leaf-strong",
  bloom: "bg-bloom-tint text-bloom",
  amber: "bg-amber-tint text-amber",
  alarm: "bg-alarm-tint text-alarm",
};

export type BadgeTone = keyof typeof TONES;

export function Badge({ tone = "plain", children }: { tone?: BadgeTone; children: ReactNode }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-0.5 text-base font-semibold whitespace-nowrap ${TONES[tone]}`}>{children}</span>
  );
}

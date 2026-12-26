import type { ReactNode } from "react";

import { Sprig } from "./Sprig";

export function EmptyNote({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="grid justify-items-center gap-3 rounded-2xl border border-dashed border-edge px-6 py-12 text-center">
      <Sprig className="h-20 text-bloom" />
      <p className="font-display text-3xl font-semibold">{title}</p>
      {children}
    </div>
  );
}

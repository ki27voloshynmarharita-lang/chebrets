import type { ReactNode } from "react";

import type { FieldFrameState } from "./use-field";

interface FieldFrameProps extends FieldFrameState {
  label: string;
  children: ReactNode;
}

export function FieldFrame({ id, label, hint, hintId, error, errorId, children }: FieldFrameProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {children}
      {hint && (
        <p id={hintId} className="text-base text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-base font-semibold text-alarm">
          {error}
        </p>
      )}
    </div>
  );
}

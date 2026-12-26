import { useId } from "react";

import { useFormState } from "./form-context";

export interface FieldText {
  name: string;
  label: string;
  hint?: string | undefined;
}

export const CONTROL_CLASS =
  "min-h-11 w-full min-w-0 rounded-lg border border-edge bg-card px-3 py-2 text-ink transition-colors placeholder:text-muted hover:border-leaf aria-invalid:border-alarm disabled:opacity-55";

export function useField({ name, hint }: Pick<FieldText, "name" | "hint">) {
  const id = useId();
  const error = useFormState().fields[name];
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ");

  return {
    frame: { id, hint, hintId, error, errorId },
    control: {
      id,
      name,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": describedBy || undefined,
      className: CONTROL_CLASS,
    },
  };
}

export type FieldFrameState = ReturnType<typeof useField>["frame"];

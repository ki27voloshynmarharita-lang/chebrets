import { type ReactNode, useEffect, useMemo, useRef } from "react";

import type { FormProblem } from "../lib";

import { FormStateContext } from "./form-context";

interface FormShellProps {
  problem: FormProblem | null | undefined;
  isBusy: boolean;
  children: ReactNode;
}

const NO_FIELDS = {};

export function FormShell({ problem, isBusy, children }: FormShellProps) {
  const alertRef = useRef<HTMLParagraphElement>(null);
  const fields = problem?.fields ?? NO_FIELDS;
  const state = useMemo(() => ({ fields, isBusy }), [fields, isBusy]);

  useEffect(() => {
    if (problem) {
      alertRef.current?.focus();
    }
  }, [problem]);

  return (
    <FormStateContext value={state}>
      {problem && (
        <p ref={alertRef} role="alert" tabIndex={-1} className="mb-4 rounded-lg bg-alarm-tint px-4 py-3 font-semibold text-alarm">
          {problem.message}
        </p>
      )}
      {children}
    </FormStateContext>
  );
}

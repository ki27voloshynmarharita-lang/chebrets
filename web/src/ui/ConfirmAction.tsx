import { useEffect, useId, useRef } from "react";
import { useFetcher } from "react-router";

import type { FormProblem } from "../lib";

import { Button } from "./Button";
import { FormShell } from "./FormShell";
import { SubmitButton } from "./SubmitButton";

interface ConfirmActionProps {
  trigger: string;
  question: string;
  details: string;
  values: Record<string, string>;
}

export function ConfirmAction({ trigger, question, details, values }: ConfirmActionProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const fetcher = useFetcher<FormProblem | null>();
  const isDone = fetcher.state === "idle" && fetcher.data === null;

  useEffect(() => {
    if (isDone) {
      dialogRef.current?.close();
    }
  }, [isDone]);

  return (
    <>
      <Button tone="alarm" size="small" onClick={() => dialogRef.current?.showModal()}>
        {trigger}
      </Button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-2xl bg-card p-6 text-ink opacity-100 shadow-2xl transition duration-200 backdrop:bg-black/50 starting:open:translate-y-3 starting:open:opacity-0"
      >
        <h2 id={titleId} className="text-3xl">
          {question}
        </h2>
        <p className="my-4 text-muted">{details}</p>
        <fetcher.Form method="post">
          <FormShell problem={fetcher.data} isBusy={fetcher.state !== "idle"}>
            {Object.entries(values).map(([name, value]) => (
              <input key={name} type="hidden" name={name} value={value} />
            ))}
            <div className="flex flex-wrap justify-end gap-3">
              <Button tone="quiet" onClick={() => dialogRef.current?.close()}>
                Ні, залишити
              </Button>
              <SubmitButton tone="alarm" busyLabel="Виконую...">
                Так, {trigger.toLocaleLowerCase("uk")}
              </SubmitButton>
            </div>
          </FormShell>
        </fetcher.Form>
      </dialog>
    </>
  );
}

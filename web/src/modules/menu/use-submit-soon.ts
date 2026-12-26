import { useEffect, useRef } from "react";
import { useSubmit } from "react-router";

const TYPING_PAUSE_MS = 350;

export function useSubmitSoon() {
  const submit = useSubmit();
  const timerRef = useRef<number>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(timerRef.current);
    },
    [],
  );

  return (form: HTMLFormElement) => {
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => void submit(form, { replace: true, preventScrollReset: true }), TYPING_PAUSE_MS);
  };
}

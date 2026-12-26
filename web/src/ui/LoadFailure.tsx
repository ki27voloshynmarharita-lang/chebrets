import { useAsyncError, useRevalidator } from "react-router";

import { failureMessage } from "../lib";

import { Button } from "./Button";

export function LoadFailure() {
  const error = useAsyncError();
  const { revalidate, state } = useRevalidator();

  return (
    <div role="alert" className="grid justify-items-start gap-4 rounded-2xl bg-alarm-tint p-6 text-alarm">
      <p className="font-semibold">{failureMessage(error)}</p>
      <Button tone="alarm" disabled={state === "loading"} onClick={() => void revalidate()}>
        Спробувати ще раз
      </Button>
    </div>
  );
}

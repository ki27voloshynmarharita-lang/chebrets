import type { ComponentProps } from "react";

import { Button } from "./Button";
import { useFormState } from "./form-context";

type SubmitButtonProps = Omit<ComponentProps<typeof Button>, "type"> & { busyLabel?: string };

export function SubmitButton({ busyLabel = "Зберігаю...", children, ...rest }: SubmitButtonProps) {
  const { isBusy } = useFormState();

  return (
    <Button {...rest} type="submit" disabled={rest.disabled === true || isBusy}>
      {isBusy ? busyLabel : children}
    </Button>
  );
}

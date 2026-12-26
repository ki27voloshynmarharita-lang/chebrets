import type { ComponentProps } from "react";

import { FieldFrame } from "./FieldFrame";
import { type FieldText, useField } from "./use-field";

type TextFieldProps = FieldText & Omit<ComponentProps<"input">, "id" | "name" | "className">;

export function TextField({ name, label, hint, ...rest }: TextFieldProps) {
  const { frame, control } = useField({ name, hint });

  return (
    <FieldFrame {...frame} label={label}>
      <input {...rest} {...control} />
    </FieldFrame>
  );
}

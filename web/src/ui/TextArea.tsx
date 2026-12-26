import type { ComponentProps } from "react";

import { FieldFrame } from "./FieldFrame";
import { type FieldText, useField } from "./use-field";

type TextAreaProps = FieldText & Omit<ComponentProps<"textarea">, "id" | "name" | "className">;

export function TextArea({ name, label, hint, ...rest }: TextAreaProps) {
  const { frame, control } = useField({ name, hint });

  return (
    <FieldFrame {...frame} label={label}>
      <textarea rows={3} {...rest} {...control} />
    </FieldFrame>
  );
}

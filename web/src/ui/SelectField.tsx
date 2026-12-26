import type { ComponentProps } from "react";

import { FieldFrame } from "./FieldFrame";
import { type FieldText, useField } from "./use-field";

export interface Choice {
  value: string;
  label: string;
}

type SelectFieldProps = FieldText & { choices: readonly Choice[] } & Omit<ComponentProps<"select">, "id" | "name" | "className">;

export function SelectField({ name, label, hint, choices, ...rest }: SelectFieldProps) {
  const { frame, control } = useField({ name, hint });

  return (
    <FieldFrame {...frame} label={label}>
      <select {...rest} {...control}>
        {choices.map((choice) => (
          <option key={choice.value} value={choice.value}>
            {choice.label}
          </option>
        ))}
      </select>
    </FieldFrame>
  );
}

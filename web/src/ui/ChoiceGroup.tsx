import type { ChangeEventHandler } from "react";

import type { Choice } from "./SelectField";

interface ChoiceGroupProps {
  name: string;
  legend: string;
  choices: readonly Choice[];
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

export function ChoiceGroup({ name, legend, choices, value, onChange }: ChoiceGroupProps) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1 font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {choices.map((choice) => (
          <label
            key={choice.value}
            className="flex min-h-11 items-center gap-2 rounded-full border border-edge bg-card px-4 transition-colors hover:border-leaf has-checked:border-leaf has-checked:bg-leaf-tint has-checked:text-leaf-strong"
          >
            <input
              type="radio"
              name={name}
              value={choice.value}
              checked={value === choice.value}
              onChange={onChange}
              className="size-4 accent-leaf"
            />
            {choice.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

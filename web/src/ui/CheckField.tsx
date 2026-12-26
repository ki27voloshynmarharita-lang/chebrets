import type { ComponentProps } from "react";

type CheckFieldProps = { label: string } & Omit<ComponentProps<"input">, "className" | "type">;

export function CheckField({ label, ...rest }: CheckFieldProps) {
  return (
    <label className="flex min-h-11 items-center gap-3">
      <input {...rest} type="checkbox" className="size-5 shrink-0 accent-leaf" />
      {label}
    </label>
  );
}

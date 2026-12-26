import type { ComponentProps } from "react";

import { buttonClass, type ButtonLook } from "./button-styles";

type ButtonProps = Omit<ComponentProps<"button">, "className"> & ButtonLook;

export function Button({ tone = "leaf", size = "regular", type = "button", ...rest }: ButtonProps) {
  return <button {...rest} type={type} className={buttonClass({ tone, size })} />;
}

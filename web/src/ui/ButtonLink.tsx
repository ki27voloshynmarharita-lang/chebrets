import { Link, type LinkProps } from "react-router";

import { buttonClass, type ButtonLook } from "./button-styles";

type ButtonLinkProps = Omit<LinkProps, "className"> & ButtonLook;

export function ButtonLink({ tone = "leaf", size = "regular", ...rest }: ButtonLinkProps) {
  return <Link {...rest} className={buttonClass({ tone, size })} />;
}

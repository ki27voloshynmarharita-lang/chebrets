import { type MiddlewareFunction, redirect } from "react-router";

import { sessionOf, signInPath } from "../lib";

export const requireSession: MiddlewareFunction = ({ context, request }) => {
  if (!sessionOf(context)) {
    throw redirect(signInPath(request.url));
  }
};

export const requireStaff: MiddlewareFunction = ({ context, request }) => {
  const session = sessionOf(context);

  if (!session) {
    throw redirect(signInPath(request.url));
  }
  if (session.account.role !== "staff") {
    throw redirect("/");
  }
};

export const requireVisitor: MiddlewareFunction = ({ context }) => {
  const session = sessionOf(context);

  if (session) {
    throw redirect(session.account.role === "staff" ? "/staff/orders" : "/");
  }
};

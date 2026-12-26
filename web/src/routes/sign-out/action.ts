import { type ActionFunctionArgs, redirect } from "react-router";

import { api, sessionClosed, storeOf } from "../../lib";

export function action({ context }: ActionFunctionArgs) {
  const store = storeOf(context);

  store.dispatch(sessionClosed());
  store.dispatch(api.util.resetApiState());

  return redirect("/");
}

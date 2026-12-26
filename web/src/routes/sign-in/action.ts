import { credentialsSchema } from "@chebrets/contracts";
import { type ActionFunctionArgs, redirect } from "react-router";

import { safeNextPath, sessionOpened, storeOf, submitForm } from "../../lib";
import { signIn } from "../../modules/account";

export async function action({ request, context }: ActionFunctionArgs) {
  const form = await request.formData();
  const { saved, problem } = await submitForm({ request, context, form, schema: credentialsSchema, send: signIn });

  if (problem) {
    return problem;
  }

  storeOf(context).dispatch(sessionOpened(saved));

  const start = saved.account.role === "staff" ? "/staff" : "/";

  return redirect(safeNextPath(new URL(request.url).searchParams.get("next"), start));
}

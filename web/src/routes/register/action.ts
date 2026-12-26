import { registrationSchema } from "@chebrets/contracts";
import { type ActionFunctionArgs, redirect } from "react-router";

import { safeNextPath, sessionOpened, storeOf, submitForm } from "../../lib";
import { register } from "../../modules/account";

export async function action({ request, context }: ActionFunctionArgs) {
  const form = await request.formData();
  const { saved, problem } = await submitForm({ request, context, form, schema: registrationSchema, send: register });

  if (problem) {
    return problem;
  }

  storeOf(context).dispatch(sessionOpened(saved));

  return redirect(safeNextPath(new URL(request.url).searchParams.get("next")));
}

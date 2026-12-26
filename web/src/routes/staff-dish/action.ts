import { type ActionFunctionArgs, redirect } from "react-router";

import { submitForm } from "../../lib";
import { dishFormSchema, saveDish } from "../../modules/menu";

export async function action({ request, context, params }: ActionFunctionArgs) {
  const form = await request.formData();
  const { problem } = await submitForm({ request, context, form, schema: dishFormSchema, send: (dish) => saveDish(dish, params.id) });

  return problem ?? redirect("/staff/dishes");
}

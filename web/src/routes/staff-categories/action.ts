import type { ActionFunctionArgs } from "react-router";

import { recordSchema, submitForm } from "../../lib";
import { categoryFormSchema, removeCategory, saveCategory } from "../../modules/menu";

export async function action({ request, context }: ActionFunctionArgs) {
  const form = await request.formData();
  const id = recordSchema.safeParse(Object.fromEntries(form)).data?.id;

  const { problem } =
    form.get("intent") === "remove"
      ? await submitForm({ request, context, form, schema: recordSchema, send: (category) => removeCategory(category.id) })
      : await submitForm({ request, context, form, schema: categoryFormSchema, send: (category) => saveCategory(category, id) });

  return problem;
}

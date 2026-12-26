import type { ActionFunctionArgs } from "react-router";

import { recordSchema, submitForm } from "../../lib";
import { removeTable, saveTable, tableFormSchema } from "../../modules/booking";

export async function action({ request, context }: ActionFunctionArgs) {
  const form = await request.formData();
  const id = recordSchema.safeParse(Object.fromEntries(form)).data?.id;

  const { problem } =
    form.get("intent") === "remove"
      ? await submitForm({ request, context, form, schema: recordSchema, send: (table) => removeTable(table.id) })
      : await submitForm({ request, context, form, schema: tableFormSchema, send: (table) => saveTable(table, id) });

  return problem;
}

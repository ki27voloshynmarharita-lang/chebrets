import type { ActionFunctionArgs } from "react-router";

import { load, recordSchema, submitForm } from "../../lib";
import { availabilitySchema, findDish, removeDish, setAvailability } from "../../modules/menu";

export async function action(args: ActionFunctionArgs) {
  const { request, context } = args;
  const form = await request.formData();

  if (form.get("intent") === "remove") {
    return (await submitForm({ request, context, form, schema: recordSchema, send: ({ id }) => removeDish(id) })).problem;
  }

  const { id } = recordSchema.parse(Object.fromEntries(form));
  const dish = await load(args, findDish(id));
  const send = ({ isAvailable }: { isAvailable: boolean }) => setAvailability(dish, isAvailable);

  return (await submitForm({ request, context, form, schema: availabilitySchema, send })).problem;
}

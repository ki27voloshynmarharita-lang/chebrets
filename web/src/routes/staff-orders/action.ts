import type { ActionFunctionArgs } from "react-router";

import { submitForm } from "../../lib";
import { moveOrder, orderMoveSchema } from "../../modules/order";

export async function action({ request, context }: ActionFunctionArgs) {
  const form = await request.formData();
  const { problem } = await submitForm({ request, context, form, schema: orderMoveSchema, send: moveOrder });

  return problem;
}

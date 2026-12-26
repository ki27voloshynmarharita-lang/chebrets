import type { ActionFunctionArgs } from "react-router";

import { submitForm } from "../../lib";
import { bookingMoveSchema, moveBooking } from "../../modules/booking";

export async function action({ request, context }: ActionFunctionArgs) {
  const form = await request.formData();
  const { problem } = await submitForm({ request, context, form, schema: bookingMoveSchema, send: moveBooking });

  return problem;
}

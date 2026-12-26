import { type ActionFunctionArgs, redirect } from "react-router";

import { submitForm } from "../../lib";
import { bookingFormSchema, createBooking } from "../../modules/booking";

export async function action({ request, context }: ActionFunctionArgs) {
  const form = await request.formData();
  const { problem } = await submitForm({ request, context, form, schema: bookingFormSchema, send: createBooking });

  return problem ?? redirect("/account/bookings");
}

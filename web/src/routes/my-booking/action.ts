import { type ActionFunctionArgs, redirect } from "react-router";

import { idOf, submitForm } from "../../lib";
import { rescheduleBooking, rescheduleFormSchema } from "../../modules/booking";

export async function action({ request, context, params }: ActionFunctionArgs) {
  const id = idOf(params);

  const { problem } = await submitForm({
    request,
    context,
    form: await request.formData(),
    schema: rescheduleFormSchema,
    send: (visit) => rescheduleBooking(id, visit),
  });

  return problem ?? redirect("/account/bookings");
}

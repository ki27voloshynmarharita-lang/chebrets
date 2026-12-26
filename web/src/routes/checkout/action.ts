import { type ActionFunctionArgs, redirect } from "react-router";

import { storeOf, submitForm } from "../../lib";
import { cartCleared } from "../../modules/cart";
import { checkoutFormSchema, placeOrder } from "../../modules/order";

export async function action({ request, context }: ActionFunctionArgs) {
  const form = await request.formData();
  const { saved, problem } = await submitForm({ request, context, form, schema: checkoutFormSchema, send: placeOrder });

  if (problem) {
    return problem;
  }

  storeOf(context).dispatch(cartCleared());

  return redirect(`/account/orders/${saved.id}`);
}

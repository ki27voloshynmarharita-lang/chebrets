import { type LoaderFunctionArgs, redirect } from "react-router";

import { load, storeOf } from "../../lib";
import { cartOf, priceCart } from "../../modules/cart";
import { listFreshDishes } from "../../modules/menu";

export async function loader(args: LoaderFunctionArgs) {
  const cart = cartOf(storeOf(args.context));

  if (cart.length === 0) {
    throw redirect("/cart");
  }

  const dishes = await load(args, listFreshDishes(cart.map(({ dishId }) => dishId)));
  const { lines, missing } = priceCart(cart, dishes);

  if (missing.length > 0) {
    throw redirect("/cart");
  }

  return { lines, requestId: crypto.randomUUID() };
}

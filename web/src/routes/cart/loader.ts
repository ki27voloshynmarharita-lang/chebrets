import type { LoaderFunctionArgs } from "react-router";

import { load, storeOf } from "../../lib";
import { cartOf } from "../../modules/cart";
import { listFreshDishes } from "../../modules/menu";

export async function loader(args: LoaderFunctionArgs) {
  const ids = cartOf(storeOf(args.context)).map(({ dishId }) => dishId);

  return { dishes: ids.length > 0 ? await load(args, listFreshDishes(ids)) : [] };
}

import type { LoaderFunctionArgs } from "react-router";

import { load, pageOf } from "../../lib";
import { listOwnOrders } from "../../modules/order";

export function loader(args: LoaderFunctionArgs) {
  return { orders: load(args, listOwnOrders(pageOf(args.request.url))) };
}

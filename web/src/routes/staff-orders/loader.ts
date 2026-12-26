import { orderQuerySchema } from "@chebrets/contracts";
import type { LoaderFunctionArgs } from "react-router";

import { load, pageOf } from "../../lib";
import { listAllOrders } from "../../modules/order";

export function loader(args: LoaderFunctionArgs) {
  const { url } = args.request;
  const status = orderQuerySchema.shape.status.safeParse(new URL(url).searchParams.get("status")).data;

  return { status, orders: load(args, listAllOrders({ page: pageOf(url), status })) };
}

import type { LoaderFunctionArgs } from "react-router";

import { idOf, load } from "../../lib";
import { findOrder } from "../../modules/order";

export function loader(args: LoaderFunctionArgs) {
  return load(args, findOrder(idOf(args.params)));
}

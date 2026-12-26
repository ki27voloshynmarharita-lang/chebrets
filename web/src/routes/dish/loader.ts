import type { LoaderFunctionArgs } from "react-router";

import { idOf, load } from "../../lib";
import { findDish } from "../../modules/menu";

export function loader(args: LoaderFunctionArgs) {
  return load(args, findDish(idOf(args.params)));
}

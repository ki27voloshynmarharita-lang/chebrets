import type { LoaderFunctionArgs } from "react-router";

import { load } from "../../lib";
import { listCategories } from "../../modules/menu";

export function loader(args: LoaderFunctionArgs) {
  return { categories: load(args, listCategories()) };
}

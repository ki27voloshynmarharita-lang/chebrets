import type { LoaderFunctionArgs } from "react-router";

import { load } from "../../lib";
import { findDish, listCategories } from "../../modules/menu";

export async function loader(args: LoaderFunctionArgs) {
  const { id } = args.params;
  const [categories, dish] = await Promise.all([load(args, listCategories()), id ? load(args, findDish(id)) : undefined]);

  return { categories, dish };
}

import type { LoaderFunctionArgs } from "react-router";

import { load } from "../../lib";
import { listCategories, listDishes, readMenuFilter } from "../../modules/menu";

export async function loader(args: LoaderFunctionArgs) {
  const filter = readMenuFilter(args.request.url);
  const categories = await load(args, listCategories());

  return { filter, categories, dishes: load(args, listDishes(filter)) };
}

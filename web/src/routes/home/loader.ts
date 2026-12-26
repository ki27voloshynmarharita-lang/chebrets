import type { LoaderFunctionArgs } from "react-router";

import { load } from "../../lib";
import { readVisitSearch } from "../../modules/booking";
import { listDishes } from "../../modules/menu";

export function loader(args: LoaderFunctionArgs) {
  return { visit: readVisitSearch(args.request.url).values, dishes: load(args, listDishes({ sort: "menu" })) };
}

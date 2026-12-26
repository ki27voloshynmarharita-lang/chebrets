import type { LoaderFunctionArgs } from "react-router";

import { load } from "../../lib";
import { listOffers, readVisitSearch } from "../../modules/booking";

export function loader(args: LoaderFunctionArgs) {
  const search = readVisitSearch(args.request.url);

  return { search, offers: search.visit && load(args, listOffers(search.visit)) };
}

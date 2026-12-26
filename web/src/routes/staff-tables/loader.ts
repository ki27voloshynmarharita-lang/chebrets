import type { LoaderFunctionArgs } from "react-router";

import { load } from "../../lib";
import { listTables } from "../../modules/booking";

export function loader(args: LoaderFunctionArgs) {
  return { tables: load(args, listTables()) };
}

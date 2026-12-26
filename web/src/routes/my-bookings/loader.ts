import type { LoaderFunctionArgs } from "react-router";

import { load } from "../../lib";
import { listOwnBookings } from "../../modules/booking";

export function loader(args: LoaderFunctionArgs) {
  return { bookings: load(args, listOwnBookings()) };
}

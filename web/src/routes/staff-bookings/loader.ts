import { bookingDayQuerySchema, restaurantClock } from "@chebrets/contracts";
import type { LoaderFunctionArgs } from "react-router";

import { load } from "../../lib";
import { listDayBookings } from "../../modules/booking";

export function loader(args: LoaderFunctionArgs) {
  const params = Object.fromEntries(new URL(args.request.url).searchParams);
  const date = bookingDayQuerySchema.safeParse(params).data?.date ?? restaurantClock(new Date()).date;

  return { date, bookings: load(args, listDayBookings(date)) };
}

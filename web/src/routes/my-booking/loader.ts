import type { LoaderFunctionArgs } from "react-router";

import { idOf, load } from "../../lib";
import { findBooking, listOffers, readVisitSearch } from "../../modules/booking";

export async function loader(args: LoaderFunctionArgs) {
  const booking = await load(args, findBooking(idOf(args.params)));
  const { date, startTime, durationMinutes, guests } = booking;
  const current = { date, startTime, durationMinutes: String(durationMinutes), guests: String(guests) };
  const search = readVisitSearch(args.request.url, current);

  return { booking, search, offers: search.visit && load(args, listOffers({ ...search.visit, bookingId: booking.id })) };
}

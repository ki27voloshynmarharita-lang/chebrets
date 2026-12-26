import type { Booking } from "@chebrets/contracts";
import { useLoaderData } from "react-router";

import { formatDate, useAutoRefresh } from "../../lib";
import { BookingCard, BookingMoves } from "../../modules/booking";
import { Deferred, EmptyNote, PageHeading, Skeleton } from "../../ui";

import { DayPicker } from "./DayPicker";
import type { loader } from "./loader";

function GuestContact({ booking: { contactName, contactPhone } }: { booking: Booking }) {
  return (
    <p>
      {contactName},{" "}
      <a href={`tel:${contactPhone}`} className="font-semibold text-leaf underline-offset-4 hover:underline">
        {contactPhone}
      </a>
    </p>
  );
}

export function StaffBookingsPage() {
  const { date, bookings } = useLoaderData<typeof loader>();

  useAutoRefresh(true);

  return (
    <>
      <PageHeading title="Бронювання" lead={formatDate(date)} />
      <DayPicker date={date} />
      <Deferred resolve={bookings} fallback={<Skeleton label="Завантажую бронювання" rowClass="h-40" />}>
        {(items) =>
          items.length === 0 ? (
            <EmptyNote title="На цей день бронювань немає" />
          ) : (
            <ul className="grid gap-4 lg:grid-cols-2">
              {items.map((booking) => (
                <li key={booking.id} className="min-w-0">
                  <BookingCard
                    booking={booking}
                    details={<GuestContact booking={booking} />}
                    actions={<BookingMoves booking={booking} role="staff" />}
                  />
                </li>
              ))}
            </ul>
          )
        }
      </Deferred>
    </>
  );
}

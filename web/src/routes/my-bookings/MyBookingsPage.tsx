import type { Booking } from "@chebrets/contracts";
import { useLoaderData } from "react-router";

import { BookingCard, BookingMoves } from "../../modules/booking";
import { ButtonLink, Deferred, EmptyNote, PageHeading, Skeleton } from "../../ui";

import type { loader } from "./loader";

function OwnBooking({ booking }: { booking: Booking }) {
  const actions = booking.status === "booked" && (
    <>
      <ButtonLink to={`/account/bookings/${booking.id}`} tone="quiet" size="small">
        Перенести
      </ButtonLink>
      <BookingMoves booking={booking} role="guest" />
    </>
  );

  return <BookingCard booking={booking} actions={actions} />;
}

export function MyBookingsPage() {
  const { bookings } = useLoaderData<typeof loader>();

  return (
    <>
      <PageHeading title="Мої бронювання" actions={<ButtonLink to="/booking">Забронювати столик</ButtonLink>} />
      <Deferred resolve={bookings} fallback={<Skeleton label="Завантажую бронювання" rowClass="h-40" />}>
        {(items) =>
          items.length === 0 ? (
            <EmptyNote title="Бронювань ще немає" />
          ) : (
            <ul className="grid gap-4 lg:grid-cols-2">
              {items.map((booking) => (
                <li key={booking.id} className="min-w-0">
                  <OwnBooking booking={booking} />
                </li>
              ))}
            </ul>
          )
        }
      </Deferred>
    </>
  );
}

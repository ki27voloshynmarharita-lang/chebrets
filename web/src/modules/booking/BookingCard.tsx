import { type Booking, visitEndTime } from "@chebrets/contracts";
import type { ReactNode } from "react";

import { countOf, formatDate } from "../../lib";
import { Badge } from "../../ui";

import { BOOKING_STATUS_LABELS, BOOKING_STATUS_TONES, GUEST_FORMS, ZONE_LABELS } from "./labels";

interface BookingCardProps {
  booking: Booking;
  details?: ReactNode;
  actions: ReactNode;
}

export function BookingCard({ booking, details, actions }: BookingCardProps) {
  const { date, startTime, table, guests, status, note } = booking;

  return (
    <article className="grid h-full content-between gap-4 rounded-2xl border border-line bg-card p-5">
      <div className="grid gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-3xl">
            {formatDate(date)}, {startTime} - {visitEndTime(booking)}
          </h2>
          <Badge tone={BOOKING_STATUS_TONES[status]}>{BOOKING_STATUS_LABELS[status]}</Badge>
        </div>
        <p>
          {table.label}, {ZONE_LABELS[table.zone].toLocaleLowerCase("uk")}, {countOf(guests, GUEST_FORMS)}
        </p>
        {details}
        {note && <p className="text-muted">Побажання: {note}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-3">{actions}</div>
    </article>
  );
}

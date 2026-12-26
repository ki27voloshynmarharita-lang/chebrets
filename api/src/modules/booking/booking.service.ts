import {
  type Booking,
  type BookingInput,
  bookingMoves,
  type BookingStatus,
  holdsTable,
  type Reschedule,
  type Viewer,
  type VisitQuery,
} from "@chebrets/contracts";

import { Failure } from "../../core/failure.js";
import { ensureMove, visibleTo } from "../../core/ownership.js";

import type { BookingStore } from "./booking.store.js";
import { createSeatingService, type SeatingOptions } from "./seating.service.js";

interface BookingServiceOptions extends SeatingOptions {
  bookings: BookingStore;
}

function requireFresh(booking: Booking | null): Booking {
  if (!booking) {
    throw new Failure("CONFLICT", "Бронювання вже змінилося. Оновіть сторінку");
  }

  return booking;
}

export function createBookingService(options: BookingServiceOptions) {
  const { bookings } = options;
  const seating = createSeatingService(options);

  const findVisible = async (viewer: Viewer, id: string) => visibleTo(viewer, await bookings.find(id));

  return {
    offers: (visit: VisitQuery) => seating.offers(visit),
    find: findVisible,
    listOwn: (viewer: Viewer) => bookings.listOwn(viewer.id),
    listOn: (date: string) => bookings.listOn(date),

    async create(viewer: Viewer, input: BookingInput): Promise<Booking> {
      const seat = await seating.chooseSeat(input);

      return bookings.create({ guestId: viewer.id, input, ...seat });
    },

    async reschedule(viewer: Viewer, id: string, visit: Reschedule): Promise<Booking> {
      const { status } = await findVisible(viewer, id);

      if (status !== "booked") {
        throw new Failure("CONFLICT", "Перенести можна лише бронювання, яке ще очікує на візит");
      }

      const seat = await seating.chooseSeat(visit);

      return requireFresh(await bookings.reschedule({ id, visit, ...seat }));
    },

    async changeStatus(viewer: Viewer, id: string, next: BookingStatus): Promise<Booking> {
      const { status } = await findVisible(viewer, id);

      ensureMove(next, { allowed: bookingMoves(status, viewer.role), staffAllowed: bookingMoves(status, "staff") });

      return requireFresh(await bookings.changeStatus({ id, from: status, to: next, isReleasing: !holdsTable(next) }));
    },
  };
}

export type BookingService = ReturnType<typeof createBookingService>;

import type { Role } from "./account.js";

export const BOOKING_STATUSES = ["booked", "seated", "finished", "cancelled", "missed"] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

const STAFF_MOVES: Record<BookingStatus, readonly BookingStatus[]> = {
  booked: ["seated", "missed", "cancelled"],
  seated: ["finished"],
  finished: [],
  cancelled: [],
  missed: [],
};

export function bookingMoves(status: BookingStatus, role: Role): BookingStatus[] {
  return STAFF_MOVES[status].filter((next) => role === "staff" || next === "cancelled");
}

export function holdsTable(status: BookingStatus): boolean {
  return STAFF_MOVES[status].length > 0;
}

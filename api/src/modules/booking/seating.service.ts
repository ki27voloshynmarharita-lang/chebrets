import {
  placeTables,
  type Reschedule,
  restaurantClock,
  seatingIssue,
  slotsOf,
  type Table,
  type TableOffer,
  type Visit,
  type VisitQuery,
} from "@chebrets/contracts";

import { Failure, invalidField, requireFound } from "../../core/failure.js";

import type { BookingStore } from "./booking.store.js";
import type { TableStore } from "./table.store.js";

export interface SeatingOptions {
  bookings: Pick<BookingStore, "takenTables">;
  tables: Pick<TableStore, "find" | "listActive">;
  now: () => Date;
}

const bySeats = (first: Table, second: Table) =>
  first.seats - second.seats || first.label.localeCompare(second.label, "uk", { numeric: true });

export function createSeatingService({ bookings, tables, now }: SeatingOptions) {
  const ensureVisitTime = (visit: Visit) => {
    const issue = seatingIssue(visit, restaurantClock(now()));

    if (issue) {
      throw invalidField(issue.field, issue.message);
    }
  };

  return {
    async offers({ bookingId, ...visit }: VisitQuery): Promise<TableOffer[]> {
      ensureVisitTime(visit);

      const [active, taken] = await Promise.all([
        tables.listActive(),
        bookings.takenTables({ date: visit.date, slots: slotsOf(visit) }, bookingId),
      ]);
      const suitable = placeTables(active)
        .filter(({ seats }) => seats >= visit.guests)
        .toSorted(bySeats);

      return suitable.map((table) => ({ ...table, isFree: !taken.includes(table.id) }));
    },

    async chooseSeat(visit: Reschedule): Promise<{ table: Table; slots: string[] }> {
      ensureVisitTime(visit);

      const table = requireFound(await tables.find(visit.tableId), "Столик не знайдено");

      if (!table.isActive) {
        throw new Failure("CONFLICT", "Столик закрито для бронювання");
      }
      if (visit.guests > table.seats) {
        throw invalidField("guests", `Місць за цим столиком: ${table.seats}`);
      }

      return { table, slots: slotsOf(visit) };
    },
  };
}

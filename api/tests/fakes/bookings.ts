import type { Booking } from "@chebrets/contracts";

import { Failure } from "../../src/core/failure.js";
import type { Owned } from "../../src/core/ownership.js";
import type { BookingStore, Claim } from "../../src/modules/booking/booking.store.js";

export function fakeBookings(): BookingStore {
  const records = new Map<string, Owned<Booking>>();
  const claims = new Map<string, string>();

  const release = (bookingId: string) => {
    for (const [key, owner] of claims) {
      if (owner === bookingId) {
        claims.delete(key);
      }
    }
  };

  const claim = (bookingId: string, { tableId, date, slots }: Claim) => {
    const keys = slots.map((slot) => `${tableId} ${date} ${slot}`);

    if (keys.some((key) => claims.has(key) && claims.get(key) !== bookingId)) {
      throw new Failure("CONFLICT", "Столик зайнято");
    }

    release(bookingId);
    keys.forEach((key) => claims.set(key, bookingId));
  };

  const save = (guestId: string, item: Booking) => {
    records.set(item.id, { guestId, item });

    return item;
  };

  return {
    listOwn: (guestId) => Promise.resolve([...records.values()].filter((record) => record.guestId === guestId).map(({ item }) => item)),
    listOn: (date) => Promise.resolve([...records.values()].map(({ item }) => item).filter((item) => item.date === date)),
    find: (id) => Promise.resolve(records.get(id) ?? null),

    takenTables: ({ date, slots }, exceptBookingId) =>
      Promise.resolve(
        [...claims]
          .filter(([, owner]) => owner !== exceptBookingId)
          .map(([key]) => key.split(" "))
          .filter(([, day, slot = ""]) => day === date && slots.includes(slot))
          .map(([tableId = ""]) => tableId),
      ),

    async create({ guestId, input, table, slots }) {
      const id = String(records.size + 1);

      claim(id, { tableId: table.id, date: input.date, slots });

      return Promise.resolve(save(guestId, { ...input, id, table, status: "booked" }));
    },

    async reschedule({ id, visit, table, slots }) {
      const record = records.get(id);

      if (record?.item.status !== "booked") {
        return Promise.resolve(null);
      }

      claim(id, { tableId: table.id, date: visit.date, slots });

      return Promise.resolve(save(record.guestId, { ...record.item, ...visit, table }));
    },

    changeStatus({ id, from, to, isReleasing }) {
      const record = records.get(id);

      if (record?.item.status !== from) {
        return Promise.resolve(null);
      }
      if (isReleasing) {
        release(id);
      }

      return Promise.resolve(save(record.guestId, { ...record.item, status: to }));
    },
  };
}

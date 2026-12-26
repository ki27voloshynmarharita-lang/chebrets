import type { Booking } from "@chebrets/contracts";

import type { Owned } from "../../src/core/ownership.js";
import type { BookingStore } from "../../src/modules/booking/booking.store.js";

import { fakeSlots } from "./slots.js";

export function fakeBookings(): BookingStore {
  const records = new Map<string, Owned<Booking>>();
  const slotLedger = fakeSlots();

  const items = () => [...records.values()];

  const save = (guestId: string, item: Booking) => {
    records.set(item.id, { guestId, item });

    return Promise.resolve(item);
  };

  return {
    listOwn: (guestId) => Promise.resolve(items().flatMap((record) => (record.guestId === guestId ? [record.item] : []))),
    listOn: (date) => Promise.resolve(items().flatMap(({ item }) => (item.date === date ? [item] : []))),
    find: (id) => Promise.resolve(records.get(id) ?? null),
    takenTables: (time, exceptBookingId) => Promise.resolve(slotLedger.takenTables(time, exceptBookingId)),

    async create({ guestId, input, table, slots }) {
      const id = String(records.size + 1);

      slotLedger.claim(id, { tableId: table.id, date: input.date, slots });

      return save(guestId, { ...input, id, table, status: "booked" });
    },

    async reschedule({ id, visit, table, slots }) {
      const record = records.get(id);

      if (record?.item.status !== "booked") {
        return null;
      }

      slotLedger.claim(id, { tableId: table.id, date: visit.date, slots });

      return save(record.guestId, { ...record.item, ...visit, table });
    },

    async changeStatus({ id, from, to, isReleasing }) {
      const record = records.get(id);

      if (record?.item.status !== from) {
        return null;
      }
      if (isReleasing) {
        slotLedger.release(id);
      }

      return save(record.guestId, { ...record.item, status: to });
    },
  };
}

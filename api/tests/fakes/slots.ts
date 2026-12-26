import { Failure } from "../../src/core/failure.js";
import type { Claim } from "../../src/modules/booking/booking.store.js";

export function fakeSlots() {
  const owners = new Map<string, string>();

  const release = (bookingId: string) => {
    [...owners].filter(([, owner]) => owner === bookingId).forEach(([key]) => owners.delete(key));
  };

  return {
    release,

    claim(bookingId: string, { tableId, date, slots }: Claim) {
      const keys = slots.map((slot) => `${tableId} ${date} ${slot}`);

      if (keys.some((key) => ![undefined, bookingId].includes(owners.get(key)))) {
        throw new Failure("CONFLICT", "Столик зайнято");
      }

      release(bookingId);
      keys.forEach((key) => owners.set(key, bookingId));
    },

    takenTables({ date, slots }: Omit<Claim, "tableId">, exceptBookingId?: string) {
      const others = [...owners].filter(([, owner]) => owner !== exceptBookingId);
      const claims = others.map(([key]) => key.split(" ") as [string, string, string]);

      return claims.filter(([, day, slot]) => day === date && slots.includes(slot)).map(([tableId]) => tableId);
    },
  };
}

import type { Order } from "@chebrets/contracts";

import type { Owned } from "../../src/core/ownership.js";
import type { OrderStore } from "../../src/modules/order/order.store.js";

interface OrderRecord extends Owned<Order> {
  requestId: string;
}

export function fakeOrders(): OrderStore {
  const records = new Map<string, OrderRecord>();

  return {
    listOwn: () => Promise.resolve({ items: [], page: 1, pageCount: 1 }),
    listAll: () => Promise.resolve({ items: [], page: 1, pageCount: 1 }),
    find: (id) => Promise.resolve(records.get(id) ?? null),

    findByRequest(guestId, requestId) {
      const found = [...records.values()].find((record) => record.guestId === guestId && record.requestId === requestId);

      return Promise.resolve(found?.item ?? null);
    },

    create({ guestId, requestId, ...details }) {
      const id = String(records.size + 1);
      const item: Order = { ...details, id, status: "placed", createdAt: "2030-05-10T09:00:00.000Z" };

      records.set(id, { guestId, requestId, item });

      return Promise.resolve(item);
    },

    changeStatus({ id, from, to }) {
      const record = records.get(id);

      if (record?.item.status !== from) {
        return Promise.resolve(null);
      }

      const item = { ...record.item, status: to };

      records.set(id, { ...record, item });

      return Promise.resolve(item);
    },
  };
}

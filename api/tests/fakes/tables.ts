import type { Table } from "@chebrets/contracts";

import type { TableStore } from "../../src/modules/booking/table.store.js";

export function fakeTables(tables: Table[]): Pick<TableStore, "listActive" | "find"> {
  return {
    listActive: () => Promise.resolve(tables.filter(({ isActive }) => isActive)),
    find: (id) => Promise.resolve(tables.find((table) => table.id === id) ?? null),
  };
}

import type { Table, TableInput } from "@chebrets/contracts";

import { Failure, requireFound } from "../../core/failure.js";

import type { TableStore } from "./table.store.js";

const NOT_FOUND = "Столик не знайдено";

export function createTableService(tables: TableStore) {
  return {
    list: () => tables.list(),
    create: (input: TableInput) => tables.create(input),

    async update(id: string, input: TableInput): Promise<Table> {
      return requireFound(await tables.update(id, input), NOT_FOUND);
    },

    async remove(id: string): Promise<void> {
      requireFound(await tables.find(id), NOT_FOUND);

      if (!(await tables.removeUnbooked(id))) {
        throw new Failure("CONFLICT", "Столик має історію бронювань. Закрийте його для бронювання замість видалення");
      }
    },
  };
}

export type TableService = ReturnType<typeof createTableService>;

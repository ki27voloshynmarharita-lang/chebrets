import type { Table, TableInput } from "@chebrets/contracts";
import type { Types } from "mongoose";

import { uniqueOr } from "../../core/database.js";
import { invalidField } from "../../core/failure.js";

import { type TableFields, tableModel } from "./table.model.js";

export interface TableStore {
  list(): Promise<Table[]>;
  listActive(): Promise<Table[]>;
  find(id: string): Promise<Table | null>;
  create(input: TableInput): Promise<Table>;
  update(id: string, input: TableInput): Promise<Table | null>;
  removeUnbooked(id: string): Promise<boolean>;
}

const taken = (field?: string) =>
  field === "spot" ? invalidField("spot", "Це місце на плані вже зайняте") : invalidField("label", "Столик із такою назвою вже є");

function toTable(stored: TableFields & { _id: Types.ObjectId }): Table {
  const { label, seats, zone, isActive, spot } = stored;

  return { id: stored._id.toString(), label, seats, zone, isActive, ...(spot && { spot }) };
}

export const tableStore: TableStore = {
  async list() {
    const stored = await tableModel.find().sort({ zone: 1, label: 1 }).collation({ locale: "uk", numericOrdering: true }).lean();

    return stored.map(toTable);
  },

  async listActive() {
    const stored = await tableModel.find({ isActive: true }).lean();

    return stored.map(toTable);
  },

  async find(id) {
    const stored = await tableModel.findById(id).lean();

    return stored && toTable(stored);
  },

  async create({ spot, ...fields }) {
    return toTable(await uniqueOr(taken, tableModel.create(spot ? { ...fields, spot } : fields)));
  },

  async update(id, { spot, ...fields }) {
    const changes = spot ? { ...fields, spot } : { ...fields, $unset: { spot: 1 } };
    const updating = tableModel.findByIdAndUpdate(id, changes, { returnDocument: "after" }).lean().exec();
    const stored = await uniqueOr(taken, updating);

    return stored && toTable(stored);
  },

  async removeUnbooked(id) {
    const { deletedCount } = await tableModel.deleteOne({ _id: id, wasBooked: false });

    return deletedCount > 0;
  },
};

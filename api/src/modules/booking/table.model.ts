import { MAX_TABLE_SEATS, SPOT_IDS, type TableInput, ZONES } from "@chebrets/contracts";
import { Schema } from "mongoose";

import { defineModel } from "../../core/database.js";

export interface TableFields extends TableInput {
  wasBooked: boolean;
}

const tableSchema = new Schema<TableFields>({
  label: { type: String, required: true, unique: true },
  seats: { type: Number, required: true },
  zone: { type: String, required: true, enum: ZONES },
  isActive: { type: Boolean, required: true },
  wasBooked: { type: Boolean, default: false },
  spot: { type: String, enum: SPOT_IDS },
});

tableSchema.index({ spot: 1 }, { unique: true, partialFilterExpression: { spot: { $type: "string" } } });

export const tableModel = defineModel("Table", tableSchema, {
  label: { bsonType: "string", minLength: 1 },
  seats: { bsonType: "number", minimum: 1, maximum: MAX_TABLE_SEATS },
  zone: { enum: ZONES },
  isActive: { bsonType: "bool" },
});

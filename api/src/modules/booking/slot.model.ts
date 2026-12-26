import { Schema, type Types } from "mongoose";

import { defineModel } from "../../core/database.js";

export interface SlotFields {
  table: Types.ObjectId;
  date: string;
  time: string;
  booking: Types.ObjectId;
}

const slotSchema = new Schema<SlotFields>({
  table: { type: Schema.Types.ObjectId, required: true, ref: "Table" },
  date: { type: String, required: true },
  time: { type: String, required: true },
  booking: { type: Schema.Types.ObjectId, required: true, ref: "Booking", index: true },
});

slotSchema.index({ date: 1, time: 1, table: 1 }, { unique: true });

export const slotModel = defineModel("Slot", slotSchema, {
  table: { bsonType: "objectId" },
  date: { bsonType: "string" },
  time: { bsonType: "string", pattern: "^\\d{2}:(00|30)$" },
  booking: { bsonType: "objectId" },
});

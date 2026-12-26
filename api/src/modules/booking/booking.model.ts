import { type Booking, BOOKING_STATUSES } from "@chebrets/contracts";
import { Schema, type Types } from "mongoose";

import { defineModel } from "../../core/database.js";

export interface BookingFields extends Omit<Booking, "id" | "table"> {
  guestId: Types.ObjectId;
  table: Types.ObjectId;
}

const bookingSchema = new Schema<BookingFields>({
  guestId: { type: Schema.Types.ObjectId, required: true, ref: "Account" },
  table: { type: Schema.Types.ObjectId, required: true, ref: "Table" },
  date: { type: String, required: true },
  startTime: { type: String, required: true },
  durationMinutes: { type: Number, required: true },
  guests: { type: Number, required: true },
  contactName: { type: String, required: true },
  contactPhone: { type: String, required: true },
  note: { type: String, default: "" },
  status: { type: String, required: true, enum: BOOKING_STATUSES },
});

bookingSchema.index({ guestId: 1, date: -1 });
bookingSchema.index({ date: 1, startTime: 1 });

export const bookingModel = defineModel("Booking", bookingSchema, {
  guestId: { bsonType: "objectId" },
  table: { bsonType: "objectId" },
  date: { bsonType: "string", pattern: "^\\d{4}-\\d{2}-\\d{2}$" },
  startTime: { bsonType: "string", pattern: "^\\d{2}:(00|30)$" },
  guests: { bsonType: "number", minimum: 1 },
  status: { enum: BOOKING_STATUSES },
});

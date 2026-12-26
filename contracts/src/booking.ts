import { z } from "zod";

import { BOOKING_STATUSES, type BookingStatus } from "./booking-status.js";
import { idSchema, personNameSchema, phoneSchema } from "./fields.js";
import { VISIT_DURATIONS } from "./seating-time.js";
import { MAX_TABLE_SEATS, type Table } from "./table.js";

const visitFields = {
  date: z.iso.date("Оберіть дату"),
  startTime: z.iso.time({ precision: -1, error: "Оберіть час" }),
};

const durationSchema = z.literal(VISIT_DURATIONS, "Оберіть тривалість");

const guestsSchema = z
  .number("Вкажіть кількість гостей")
  .int("Кількість гостей має бути цілою")
  .min(1, "Щонайменше 1 гість")
  .max(MAX_TABLE_SEATS, `Щонайбільше ${MAX_TABLE_SEATS} гостей`);

export const visitSchema = z.object({
  ...visitFields,
  durationMinutes: durationSchema,
  guests: guestsSchema,
});

export const visitQuerySchema = z.object({
  ...visitFields,
  durationMinutes: z.coerce.number().pipe(durationSchema),
  guests: z.coerce.number().pipe(guestsSchema),
  bookingId: idSchema.optional(),
});

export const rescheduleSchema = visitSchema.extend({ tableId: idSchema });

export const bookingInputSchema = rescheduleSchema.extend({
  contactName: personNameSchema,
  contactPhone: phoneSchema,
  note: z.string().trim().max(300, "Побажання задовгі: до 300 символів"),
});

export const bookingStatusSchema = z.object({ status: z.enum(BOOKING_STATUSES) });

export const bookingDayQuerySchema = z.object({ date: z.iso.date("Оберіть дату") });

export type Visit = z.infer<typeof visitSchema>;
export type VisitQuery = z.infer<typeof visitQuerySchema>;
export type Reschedule = z.infer<typeof rescheduleSchema>;
export type BookingInput = z.infer<typeof bookingInputSchema>;

export interface Booking extends Visit {
  id: string;
  table: Pick<Table, "id" | "label" | "zone">;
  contactName: string;
  contactPhone: string;
  note: string;
  status: BookingStatus;
}

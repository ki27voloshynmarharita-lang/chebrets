import { bookingInputSchema, bookingStatusSchema, rescheduleSchema, tableInputSchema, ZONES } from "@chebrets/contracts";
import { z } from "zod";

import { switchField, wholeNumberField } from "../../lib";

const visitTexts = {
  tableId: z.string("Оберіть столик"),
  date: z.string(),
  startTime: z.string(),
  durationMinutes: wholeNumberField,
  guests: wholeNumberField,
};

export const rescheduleFormSchema = z
  .object(visitTexts)
  .transform((value): unknown => value)
  .pipe(rescheduleSchema);

export const bookingFormSchema = z
  .object({ ...visitTexts, contactName: z.string(), contactPhone: z.string(), note: z.string() })
  .transform((value): unknown => value)
  .pipe(bookingInputSchema);

export const bookingMoveSchema = bookingStatusSchema.extend({ id: z.string() });

export const tableFormSchema = z
  .object({
    label: z.string(),
    seats: wholeNumberField,
    zone: z.enum(ZONES),
    isActive: switchField,
    spot: z.string().transform((value) => value || null),
  })
  .transform((value): unknown => value)
  .pipe(tableInputSchema);

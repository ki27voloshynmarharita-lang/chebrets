import { z } from "zod";

const KOPIYKAS_IN_HRYVNIA = 100;

export const wholeNumberField = z
  .string()
  .trim()
  .regex(/^\d+$/, "Вкажіть ціле число")
  .transform(Number);

export const moneyField = z
  .string()
  .trim()
  .regex(/^\d+([.,]\d{1,2})?$/, "Вкажіть суму, наприклад 125 або 125,50")
  .transform((value) => Math.round(Number(value.replace(",", ".")) * KOPIYKAS_IN_HRYVNIA));

export const switchField = z
  .literal("on")
  .optional()
  .transform((value) => value === "on");

export const recordSchema = z.object({ id: z.string() });

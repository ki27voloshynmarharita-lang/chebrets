import { z } from "zod";

export const ZONES = ["hall", "terrace", "bar"] as const;

export type Zone = (typeof ZONES)[number];

export const MAX_TABLE_SEATS = 20;

export const tableInputSchema = z.object({
  label: z.string("Вкажіть назву").trim().min(1, "Вкажіть назву").max(20, "Назва задовга: до 20 символів"),
  seats: z
    .number("Вкажіть кількість місць")
    .int("Кількість місць має бути цілою")
    .min(1, "Щонайменше 1 місце")
    .max(MAX_TABLE_SEATS, `Щонайбільше ${MAX_TABLE_SEATS} місць`),
  zone: z.enum(ZONES, "Оберіть зону"),
  isActive: z.boolean(),
});

export type TableInput = z.infer<typeof tableInputSchema>;

export interface Table extends TableInput {
  id: string;
}

export interface TableOffer extends Table {
  isFree: boolean;
}

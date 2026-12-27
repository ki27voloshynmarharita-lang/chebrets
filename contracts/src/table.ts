import { z } from "zod";

import { isSpotInZone, SPOT_IDS } from "./floor.js";

export const ZONES = ["hall", "terrace", "bar"] as const;

export type Zone = (typeof ZONES)[number];

export const MAX_TABLE_SEATS = 20;

const tableFields = z.object({
  label: z.string("Вкажіть назву").trim().min(1, "Вкажіть назву").max(20, "Назва задовга: до 20 символів"),
  seats: z
    .number("Вкажіть кількість місць")
    .int("Кількість місць має бути цілою")
    .min(1, "Щонайменше 1 місце")
    .max(MAX_TABLE_SEATS, `Щонайбільше ${MAX_TABLE_SEATS} місць`),
  zone: z.enum(ZONES, "Оберіть зону"),
  isActive: z.boolean(),
  spot: z.enum(SPOT_IDS, "Оберіть місце на плані").nullish(),
});

export const tableInputSchema = tableFields.refine(({ spot, zone }) => !spot || isSpotInZone(spot, zone), {
  path: ["spot"],
  error: "Це місце в іншій зоні",
});

export type TableInput = z.infer<typeof tableInputSchema>;

export interface Table extends TableInput {
  id: string;
}

export interface TableOffer extends Table {
  isFree: boolean;
}

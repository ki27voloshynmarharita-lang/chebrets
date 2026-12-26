import { z } from "zod";

export const idSchema = z.string().regex(/^[a-f\d]{24}$/, "Некоректний ідентифікатор");

export const idParamsSchema = z.object({ id: idSchema });

export const personNameSchema = z
  .string("Вкажіть імʼя")
  .trim()
  .min(2, "Імʼя має містити щонайменше 2 символи")
  .max(60, "Імʼя задовге: до 60 символів");

function normalizePhone(value: string): string {
  const compact = value.replace(/[\s()-]/g, "");

  return /^0\d{9}$/.test(compact) ? `+38${compact}` : compact;
}

export const phoneSchema = z
  .string("Вкажіть телефон")
  .transform(normalizePhone)
  .pipe(z.string().regex(/^\+380\d{9}$/, "Телефон у форматі +380501234567"));

export const pageQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
});

export type PageQuery = z.infer<typeof pageQuerySchema>;

export interface Page<Item> {
  items: Item[];
  page: number;
  pageCount: number;
}

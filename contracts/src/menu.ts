import { z } from "zod";

import { idSchema } from "./fields.js";
import { MAX_ORDER_LINES } from "./order.js";

export const DIETS = ["vegetarian", "vegan", "spicy", "gluten-free"] as const;
export const DISH_SORTS = ["menu", "price-asc", "price-desc", "title"] as const;

export type Diet = (typeof DIETS)[number];
export type DishSort = (typeof DISH_SORTS)[number];

export const categoryInputSchema = z.object({
  title: z.string("Вкажіть назву").trim().min(2, "Назва має містити щонайменше 2 символи").max(40, "Назва задовга: до 40 символів"),
  position: z
    .number("Вкажіть порядковий номер")
    .int("Порядковий номер має бути цілим")
    .min(1, "Порядковий номер починається з 1")
    .max(99, "Порядковий номер не більший за 99"),
});

export const dishInputSchema = z.object({
  title: z.string("Вкажіть назву").trim().min(2, "Назва має містити щонайменше 2 символи").max(80, "Назва задовга: до 80 символів"),
  description: z.string().trim().max(500, "Опис задовгий: до 500 символів"),
  categoryId: idSchema,
  price: z.number("Вкажіть ціну").int("Ціна має бути в цілих копійках").min(100, "Ціна від 1 грн").max(1_000_000, "Ціна до 10 000 грн"),
  weightGrams: z.number("Вкажіть вагу").int("Вага має бути цілим числом").min(1, "Вага від 1 г").max(5000, "Вага до 5000 г"),
  diets: z.array(z.enum(DIETS)),
  isAvailable: z.boolean(),
  photoUrl: z.url({ protocol: /^https$/, error: "Посилання на фото має починатися з https://" }).nullable(),
});

const idListSchema = z
  .string()
  .transform((value) => value.split(","))
  .pipe(z.array(idSchema).max(MAX_ORDER_LINES));

export const dishQuerySchema = z.object({
  search: z.string().trim().max(60).optional(),
  category: idSchema.optional(),
  diet: z.enum(DIETS).optional(),
  sort: z.enum(DISH_SORTS).default("menu"),
  ids: idListSchema.optional(),
});

export type CategoryInput = z.infer<typeof categoryInputSchema>;
export type DishInput = z.infer<typeof dishInputSchema>;
export type DishQuery = z.infer<typeof dishQuerySchema>;

export interface Category extends CategoryInput {
  id: string;
}

export interface Dish extends DishInput {
  id: string;
}

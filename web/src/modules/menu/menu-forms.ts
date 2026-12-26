import { categoryInputSchema, type Diet, DIETS, type Dish, dishInputSchema } from "@chebrets/contracts";
import { z } from "zod";

import { moneyField, switchField, toMoneyInput, wholeNumberField } from "../../lib";

export const categoryFormSchema = z.object({ title: z.string(), position: wholeNumberField }).pipe(categoryInputSchema);

export const dishFormSchema = z
  .object({
    title: z.string(),
    description: z.string(),
    categoryId: z.string(),
    price: moneyField,
    weightGrams: wholeNumberField,
    "diets[]": z.array(z.enum(DIETS)).default([]),
    isAvailable: switchField,
    photoUrl: z
      .string()
      .trim()
      .transform((value) => value || null),
  })
  .transform(({ "diets[]": diets, ...dish }) => ({ ...dish, diets }))
  .pipe(dishInputSchema);

const BLANK_DISH = {
  title: "",
  description: "",
  categoryId: "",
  price: "",
  weightGrams: "",
  diets: [] as Diet[],
  isAvailable: true,
  photoUrl: "",
};

export function toDishValues(dish: Dish | undefined): typeof BLANK_DISH {
  if (!dish) {
    return BLANK_DISH;
  }

  return { ...dish, price: toMoneyInput(dish.price), weightGrams: String(dish.weightGrams), photoUrl: dish.photoUrl ?? "" };
}

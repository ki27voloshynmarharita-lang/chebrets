import type { Dish } from "@chebrets/contracts";
import { z } from "zod";

import { saveDish } from "./menu-api";

export const availabilitySchema = z.object({ id: z.string(), isAvailable: z.stringbool() });

export function setAvailability({ id, ...dish }: Dish, isAvailable: boolean) {
  return saveDish({ ...dish, isAvailable }, id);
}

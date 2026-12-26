import { type DishQuery, dishQuerySchema } from "@chebrets/contracts";

export type MenuFilter = Omit<DishQuery, "ids">;

const filterSchema = dishQuerySchema.omit({ ids: true });

export function readMenuFilter(url: string): MenuFilter {
  const filled = [...new URL(url).searchParams].filter(([, value]) => value !== "");

  return filterSchema.safeParse(Object.fromEntries(filled)).data ?? { sort: "menu" };
}

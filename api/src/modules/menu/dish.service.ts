import type { Dish, DishInput, DishQuery } from "@chebrets/contracts";

import { Failure, invalidField, requireFound } from "../../core/failure.js";

import type { CategoryStore } from "./category.store.js";
import type { DishStore } from "./dish.store.js";

const NOT_FOUND = "Страву не знайдено";

interface DishServiceOptions {
  dishes: DishStore;
  categories: Pick<CategoryStore, "exists">;
}

export function createDishService({ dishes, categories }: DishServiceOptions) {
  const requireCategory = async (categoryId: string) => {
    if (!(await categories.exists(categoryId))) {
      throw invalidField("categoryId", "Такої категорії немає");
    }
  };

  return {
    list: (query: DishQuery) => dishes.list(query),

    async find(id: string): Promise<Dish> {
      return requireFound(await dishes.find(id), NOT_FOUND);
    },

    async create(input: DishInput): Promise<Dish> {
      await requireCategory(input.categoryId);

      return dishes.create(input);
    },

    async update(id: string, input: DishInput): Promise<Dish> {
      await requireCategory(input.categoryId);

      return requireFound(await dishes.update(id, input), NOT_FOUND);
    },

    async remove(id: string): Promise<void> {
      if (!(await dishes.remove(id))) {
        throw new Failure("NOT_FOUND", NOT_FOUND);
      }
    },
  };
}

export type DishService = ReturnType<typeof createDishService>;

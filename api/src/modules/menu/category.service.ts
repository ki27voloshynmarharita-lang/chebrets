import type { Category, CategoryInput } from "@chebrets/contracts";

import { Failure, requireFound } from "../../core/failure.js";

import type { CategoryStore } from "./category.store.js";
import type { DishStore } from "./dish.store.js";

const NOT_FOUND = "Категорію не знайдено";

interface CategoryServiceOptions {
  categories: CategoryStore;
  dishes: Pick<DishStore, "hasInCategory">;
}

export function createCategoryService({ categories, dishes }: CategoryServiceOptions) {
  return {
    list: () => categories.list(),
    create: (input: CategoryInput) => categories.create(input),

    async update(id: string, input: CategoryInput): Promise<Category> {
      return requireFound(await categories.update(id, input), NOT_FOUND);
    },

    async remove(id: string): Promise<void> {
      if (await dishes.hasInCategory(id)) {
        throw new Failure("CONFLICT", "У категорії є страви. Спершу перенесіть або видаліть їх");
      }

      if (!(await categories.remove(id))) {
        throw new Failure("NOT_FOUND", NOT_FOUND);
      }
    },
  };
}

export type CategoryService = ReturnType<typeof createCategoryService>;

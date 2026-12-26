import type { Api } from "../../core/server.js";

import { createCategoryHandlers } from "./category.handler.js";
import { categoryRoutes } from "./category.route.js";
import { createCategoryService } from "./category.service.js";
import type { CategoryStore } from "./category.store.js";
import { createDishHandlers } from "./dish.handler.js";
import { dishRoutes } from "./dish.route.js";
import { createDishService } from "./dish.service.js";
import type { DishStore } from "./dish.store.js";

export { categoryStore, type CategoryStore } from "./category.store.js";
export { dishStore, type DishStore } from "./dish.store.js";

export interface MenuStores {
  categories: CategoryStore;
  dishes: DishStore;
}

export function mountMenu(api: Api, stores: MenuStores): void {
  categoryRoutes(api, createCategoryHandlers(createCategoryService(stores)));
  dishRoutes(api, createDishHandlers(createDishService(stores)));
}

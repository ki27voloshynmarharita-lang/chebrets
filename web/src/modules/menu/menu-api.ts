import type { Category, CategoryInput, Dish, DishInput, DishQuery } from "@chebrets/contracts";

import { api } from "../../lib";

type DishFilter = Partial<DishQuery>;

interface Saved<Input> {
  id: string | undefined;
  input: Input;
}

const saveRequest = <Input extends object>(collection: string, { id, input }: Saved<Input>) =>
  id ? { path: `${collection}/${id}`, method: "PUT" as const, body: input } : { path: collection, method: "POST" as const, body: input };

const menuApi = api.injectEndpoints({
  endpoints: (build) => ({
    categories: build.query<Category[], undefined>({
      query: () => ({ path: "/categories" }),
      providesTags: ["Category"],
    }),
    dishes: build.query<Dish[], DishFilter>({
      query: ({ ids, ...filter }) => ({ path: "/dishes", query: { ...filter, ids: ids?.join(",") } }),
      providesTags: ["Dish"],
    }),
    dish: build.query<Dish, string>({
      query: (id) => ({ path: `/dishes/${id}` }),
      providesTags: ["Dish"],
    }),
    saveCategory: build.mutation<Category, Saved<CategoryInput>>({
      query: (saved) => saveRequest("/categories", saved),
      invalidatesTags: ["Category"],
    }),
    removeCategory: build.mutation<null, string>({
      query: (id) => ({ path: `/categories/${id}`, method: "DELETE" }),
      invalidatesTags: ["Category"],
    }),
    saveDish: build.mutation<Dish, Saved<DishInput>>({
      query: (saved) => saveRequest("/dishes", saved),
      invalidatesTags: ["Dish"],
    }),
    removeDish: build.mutation<null, string>({
      query: (id) => ({ path: `/dishes/${id}`, method: "DELETE" }),
      invalidatesTags: ["Dish"],
    }),
  }),
});

const { endpoints } = menuApi;
const CACHED = { subscribe: false };
const FRESH = { subscribe: false, forceRefetch: true };
const UNTRACKED = { track: false };

export const listCategories = () => endpoints.categories.initiate(undefined, CACHED);
export const listDishes = (filter: DishFilter = {}) => endpoints.dishes.initiate(filter, CACHED);
export const listFreshDishes = (ids: string[]) => endpoints.dishes.initiate({ ids }, FRESH);
export const findDish = (id: string) => endpoints.dish.initiate(id, CACHED);

export const saveCategory = (input: CategoryInput, id?: string) => endpoints.saveCategory.initiate({ id, input }, UNTRACKED);
export const removeCategory = (id: string) => endpoints.removeCategory.initiate(id, UNTRACKED);
export const saveDish = (input: DishInput, id?: string) => endpoints.saveDish.initiate({ id, input }, UNTRACKED);
export const removeDish = (id: string) => endpoints.removeDish.initiate(id, UNTRACKED);

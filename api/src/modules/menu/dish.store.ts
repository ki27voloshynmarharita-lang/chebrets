import type { Dish, DishInput, DishQuery, DishSort } from "@chebrets/contracts";
import type { QueryFilter, SortOrder, Types } from "mongoose";

import { dishModel, type DishFields } from "./dish.model.js";

export interface DishStore {
  list(query: DishQuery): Promise<Dish[]>;
  find(id: string): Promise<Dish | null>;
  hasInCategory(categoryId: string): Promise<boolean>;
  create(input: DishInput): Promise<Dish>;
  update(id: string, input: DishInput): Promise<Dish | null>;
  remove(id: string): Promise<boolean>;
}

const SORT_FIELDS: Record<DishSort, Record<string, SortOrder>> = {
  menu: { title: 1 },
  title: { title: 1 },
  "price-asc": { price: 1, title: 1 },
  "price-desc": { price: -1, title: 1 },
};

const escapeRegex = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function toFilter({ search, category, diet, ids }: DishQuery): QueryFilter<DishFields> {
  const pattern = search && { $regex: escapeRegex(search), $options: "i" };

  return {
    ...(pattern && { $or: [{ title: pattern }, { description: pattern }] }),
    ...(category && { categoryId: category }),
    ...(diet && { diets: diet }),
    ...(ids && { _id: { $in: ids } }),
  };
}

function toDish(stored: DishFields & { _id: Types.ObjectId }): Dish {
  const { title, description, categoryId, price, weightGrams, diets, isAvailable, photoUrl } = stored;

  return {
    id: stored._id.toString(),
    categoryId: categoryId.toString(),
    title,
    description,
    price,
    weightGrams,
    diets,
    isAvailable,
    photoUrl,
  };
}

export const dishStore: DishStore = {
  async list(query) {
    const stored = await dishModel.find(toFilter(query)).sort(SORT_FIELDS[query.sort]).collation({ locale: "uk" }).lean();

    return stored.map(toDish);
  },

  async find(id) {
    const stored = await dishModel.findById(id).lean();

    return stored && toDish(stored);
  },

  async hasInCategory(categoryId) {
    return (await dishModel.exists({ categoryId })) !== null;
  },

  async create(input) {
    return toDish(await dishModel.create(input));
  },

  async update(id, input) {
    const stored = await dishModel.findByIdAndUpdate(id, input, { returnDocument: "after" }).lean();

    return stored && toDish(stored);
  },

  async remove(id) {
    const { deletedCount } = await dishModel.deleteOne({ _id: id });

    return deletedCount > 0;
  },
};

import type { Category, CategoryInput } from "@chebrets/contracts";
import type { Types } from "mongoose";

import { uniqueOr } from "../../core/database.js";
import { invalidField } from "../../core/failure.js";

import { categoryModel } from "./category.model.js";

export interface CategoryStore {
  list(): Promise<Category[]>;
  exists(id: string): Promise<boolean>;
  create(input: CategoryInput): Promise<Category>;
  update(id: string, input: CategoryInput): Promise<Category | null>;
  remove(id: string): Promise<boolean>;
}

const titleTaken = () => invalidField("title", "Категорія з такою назвою вже є");

function toCategory(stored: CategoryInput & { _id: Types.ObjectId }): Category {
  return { id: stored._id.toString(), title: stored.title, position: stored.position };
}

export const categoryStore: CategoryStore = {
  async list() {
    const stored = await categoryModel.find().sort({ position: 1, title: 1 }).lean();

    return stored.map(toCategory);
  },

  async exists(id) {
    return (await categoryModel.exists({ _id: id })) !== null;
  },

  async create(input) {
    return toCategory(await uniqueOr(titleTaken(), categoryModel.create(input)));
  },

  async update(id, input) {
    const updating = categoryModel.findByIdAndUpdate(id, input, { returnDocument: "after" }).lean().exec();
    const stored = await uniqueOr(titleTaken(), updating);

    return stored && toCategory(stored);
  },

  async remove(id) {
    const { deletedCount } = await categoryModel.deleteOne({ _id: id });

    return deletedCount > 0;
  },
};

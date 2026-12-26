import type { CategoryInput } from "@chebrets/contracts";
import { Schema } from "mongoose";

import { defineModel } from "../../core/database.js";

const categorySchema = new Schema<CategoryInput>({
  title: { type: String, required: true, unique: true },
  position: { type: Number, required: true },
});

export const categoryModel = defineModel("Category", categorySchema, {
  title: { bsonType: "string", minLength: 1 },
  position: { bsonType: "number", minimum: 1 },
});

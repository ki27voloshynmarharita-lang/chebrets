import { DIETS, type DishInput } from "@chebrets/contracts";
import { Schema, type Types } from "mongoose";

import { defineModel } from "../../core/database.js";

export interface DishFields extends Omit<DishInput, "categoryId"> {
  categoryId: Types.ObjectId;
}

const dishSchema = new Schema<DishFields>({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  categoryId: { type: Schema.Types.ObjectId, required: true, ref: "Category", index: true },
  price: { type: Number, required: true },
  weightGrams: { type: Number, required: true },
  diets: { type: [String], enum: DIETS },
  isAvailable: { type: Boolean, required: true },
  photoUrl: { type: String, default: null },
});

export const dishModel = defineModel("Dish", dishSchema, {
  title: { bsonType: "string", minLength: 1 },
  categoryId: { bsonType: "objectId" },
  price: { bsonType: "number", minimum: 1, multipleOf: 1 },
  weightGrams: { bsonType: "number", minimum: 1, multipleOf: 1 },
  diets: { bsonType: "array", items: { enum: DIETS } },
  isAvailable: { bsonType: "bool" },
});

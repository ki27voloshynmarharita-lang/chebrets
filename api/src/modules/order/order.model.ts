import { FULFILMENTS, type Order, ORDER_STATUSES } from "@chebrets/contracts";
import { Schema, type Types } from "mongoose";

import { defineModel } from "../../core/database.js";

export interface OrderFields extends Omit<Order, "id" | "createdAt"> {
  guestId: Types.ObjectId;
  requestId: string;
  createdAt: Date;
}

const lineSchema = new Schema<Order["lines"][number]>(
  {
    dishId: { type: String, required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
  },
  { _id: false },
);

const orderSchema = new Schema<OrderFields>({
  guestId: { type: Schema.Types.ObjectId, required: true, ref: "Account" },
  requestId: { type: String, required: true },
  lines: { type: [lineSchema], required: true },
  fulfilment: { type: String, required: true, enum: FULFILMENTS },
  address: { type: String, default: "" },
  contactName: { type: String, required: true },
  contactPhone: { type: String, required: true },
  comment: { type: String, default: "" },
  subtotal: { type: Number, required: true },
  deliveryFee: { type: Number, required: true },
  total: { type: Number, required: true },
  status: { type: String, required: true, enum: ORDER_STATUSES },
  createdAt: { type: Date, default: Date.now },
});

orderSchema.index({ guestId: 1, requestId: 1 }, { unique: true });
orderSchema.index({ guestId: 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: -1 });

const money = { bsonType: "number", minimum: 0, multipleOf: 1 };

export const orderModel = defineModel("Order", orderSchema, {
  guestId: { bsonType: "objectId" },
  requestId: { bsonType: "string" },
  lines: {
    bsonType: "array",
    minItems: 1,
    items: {
      bsonType: "object",
      required: ["price", "quantity"],
      properties: { price: money, quantity: { bsonType: "number", minimum: 1 } },
    },
  },
  subtotal: money,
  deliveryFee: money,
  total: money,
  status: { enum: ORDER_STATUSES },
});

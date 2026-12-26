import { z } from "zod";

import { idSchema, pageQuerySchema, personNameSchema, phoneSchema } from "./fields.js";
import { FULFILMENTS, type OrderQuote } from "./order-quote.js";
import { ORDER_STATUSES, type OrderStatus } from "./order-status.js";

export const MAX_ORDER_LINES = 40;
export const MAX_LINE_QUANTITY = 20;

const orderLineSchema = z.object({
  dishId: idSchema,
  quantity: z
    .number()
    .int("Кількість має бути цілою")
    .min(1, "Щонайменше 1 порція")
    .max(MAX_LINE_QUANTITY, `Щонайбільше ${MAX_LINE_QUANTITY} порцій`),
});

const orderLinesSchema = z
  .array(orderLineSchema)
  .min(1, "Кошик порожній")
  .max(MAX_ORDER_LINES, `Щонайбільше ${MAX_ORDER_LINES} страв у замовленні`)
  .refine((lines) => new Set(lines.map(({ dishId }) => dishId)).size === lines.length, "Страви в замовленні не повинні повторюватися");

export const orderInputSchema = z
  .object({
    requestId: z.uuid(),
    lines: orderLinesSchema,
    fulfilment: z.enum(FULFILMENTS, "Оберіть спосіб отримання"),
    address: z.string().trim().max(200, "Адреса задовга: до 200 символів"),
    contactName: personNameSchema,
    contactPhone: phoneSchema,
    comment: z.string().trim().max(300, "Коментар задовгий: до 300 символів"),
    expectedTotal: z.number().int().min(0),
  })
  .refine(({ fulfilment, address }) => fulfilment === "pickup" || address.length > 0, {
    path: ["address"],
    error: "Вкажіть адресу доставки",
  });

export const orderStatusSchema = z.object({ status: z.enum(ORDER_STATUSES) });

export const orderQuerySchema = pageQuerySchema.extend({ status: z.enum(ORDER_STATUSES).optional() });

export type OrderInput = z.infer<typeof orderInputSchema>;
export type OrderLine = z.infer<typeof orderLineSchema>;
export type OrderQuery = z.infer<typeof orderQuerySchema>;

export interface OrderedDish extends OrderLine {
  title: string;
  price: number;
}

export interface Order extends OrderQuote, Pick<OrderInput, "fulfilment" | "address" | "contactName" | "contactPhone" | "comment"> {
  id: string;
  lines: OrderedDish[];
  status: OrderStatus;
  createdAt: string;
}

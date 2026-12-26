import type { Order, OrderQuery, OrderStatus, Page, PageQuery } from "@chebrets/contracts";
import type { QueryFilter, Types } from "mongoose";

import { isDuplicateKey } from "../../core/database.js";
import type { Owned } from "../../core/ownership.js";

import { type OrderFields, orderModel } from "./order.model.js";

const PAGE_SIZE = 10;

export interface NewOrder extends Omit<Order, "id" | "status" | "createdAt"> {
  guestId: string;
  requestId: string;
}

export interface StatusChange {
  id: string;
  from: OrderStatus;
  to: OrderStatus;
}

export interface OrderStore {
  listOwn(guestId: string, query: PageQuery): Promise<Page<Order>>;
  listAll(query: OrderQuery): Promise<Page<Order>>;
  find(id: string): Promise<Owned<Order> | null>;
  findByRequest(guestId: string, requestId: string): Promise<Order | null>;
  create(order: NewOrder): Promise<Order>;
  changeStatus(change: StatusChange): Promise<Order | null>;
}

function toOrder(stored: OrderFields & { _id: Types.ObjectId }): Order {
  const { lines, fulfilment, address, contactName, contactPhone, comment, subtotal, deliveryFee, total, status } = stored;

  return {
    id: stored._id.toString(),
    lines: lines.map(({ dishId, title, price, quantity }) => ({ dishId, title, price, quantity })),
    fulfilment,
    address,
    contactName,
    contactPhone,
    comment,
    subtotal,
    deliveryFee,
    total,
    status,
    createdAt: stored.createdAt.toISOString(),
  };
}

async function pageOf(filter: QueryFilter<OrderFields>, page: number): Promise<Page<Order>> {
  const [stored, count] = await Promise.all([
    orderModel
      .find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip((page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .lean(),
    orderModel.countDocuments(filter),
  ]);

  return { items: stored.map(toOrder), page, pageCount: Math.max(1, Math.ceil(count / PAGE_SIZE)) };
}

async function findByRequest(guestId: string, requestId: string): Promise<Order | null> {
  const stored = await orderModel.findOne({ guestId, requestId }).lean();

  return stored && toOrder(stored);
}

export const orderStore: OrderStore = {
  findByRequest,
  listOwn: (guestId, { page }) => pageOf({ guestId }, page),
  listAll: ({ status, page }) => pageOf(status ? { status } : {}, page),

  async find(id) {
    const stored = await orderModel.findById(id).lean();

    return stored && { guestId: stored.guestId.toString(), item: toOrder(stored) };
  },

  async create(order) {
    try {
      return toOrder(await orderModel.insertOne({ ...order, status: "placed" }));
    } catch (error) {
      const existing = isDuplicateKey(error) ? await findByRequest(order.guestId, order.requestId) : null;

      if (existing) {
        return existing;
      }

      throw error;
    }
  },

  async changeStatus({ id, from, to }) {
    const stored = await orderModel.findOneAndUpdate({ _id: id, status: from }, { status: to }, { returnDocument: "after" }).lean();

    return stored && toOrder(stored);
  },
};

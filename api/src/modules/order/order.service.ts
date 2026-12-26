import {
  type Dish,
  type Order,
  type OrderedDish,
  type OrderInput,
  type OrderLine,
  orderMoves,
  type OrderQuery,
  type OrderStatus,
  type PageQuery,
  quoteOrder,
  type Viewer,
} from "@chebrets/contracts";

import { Failure } from "../../core/failure.js";
import { ensureMove, visibleTo } from "../../core/ownership.js";

import type { OrderStore } from "./order.store.js";

export type FindDishes = (ids: string[]) => Promise<Dish[]>;

interface OrderServiceOptions {
  orders: OrderStore;
  findDishes: FindDishes;
}

function priceLines(lines: OrderLine[], dishes: Dish[]): OrderedDish[] {
  return lines.map(({ dishId, quantity }) => {
    const dish = dishes.find(({ id }) => id === dishId);

    if (!dish?.isAvailable) {
      throw new Failure("CONFLICT", `${dish ? `«${dish.title}»` : "Однієї зі страв"} сьогодні немає. Приберіть її з кошика`);
    }

    return { dishId, title: dish.title, price: dish.price, quantity };
  });
}

export function createOrderService({ orders, findDishes }: OrderServiceOptions) {
  const findVisible = async (viewer: Viewer, id: string) => visibleTo(viewer, await orders.find(id));

  return {
    find: findVisible,
    listOwn: (viewer: Viewer, query: PageQuery) => orders.listOwn(viewer.id, query),
    listAll: (query: OrderQuery) => orders.listAll(query),

    async place(viewer: Viewer, { expectedTotal, ...input }: OrderInput): Promise<Order> {
      const repeated = await orders.findByRequest(viewer.id, input.requestId);

      if (repeated) {
        return repeated;
      }

      const lines = priceLines(input.lines, await findDishes(input.lines.map(({ dishId }) => dishId)));
      const quote = quoteOrder(lines, input.fulfilment);

      if (quote.total !== expectedTotal) {
        throw new Failure("PRICE_CHANGED", "Ціни в меню змінилися. Перевірте нову суму й підтвердіть замовлення ще раз");
      }

      return orders.create({ ...input, ...quote, lines, guestId: viewer.id });
    },

    async changeStatus(viewer: Viewer, id: string, next: OrderStatus): Promise<Order> {
      const { status } = await findVisible(viewer, id);

      ensureMove(next, { allowed: orderMoves(status, viewer.role), staffAllowed: orderMoves(status, "staff") });

      const order = await orders.changeStatus({ id, from: status, to: next });

      if (!order) {
        throw new Failure("CONFLICT", "Статус замовлення вже змінився. Оновіть сторінку");
      }

      return order;
    },
  };
}

export type OrderService = ReturnType<typeof createOrderService>;

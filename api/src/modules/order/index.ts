import type { Api } from "../../core/server.js";

import { createOrderHandlers } from "./order.handler.js";
import { orderRoutes } from "./order.route.js";
import { createOrderService, type FindDishes } from "./order.service.js";
import type { OrderStore } from "./order.store.js";

export { orderStore, type OrderStore } from "./order.store.js";

export interface OrderDependencies {
  orders: OrderStore;
  findDishes: FindDishes;
}

export function mountOrders(api: Api, dependencies: OrderDependencies): void {
  orderRoutes(api, createOrderHandlers(createOrderService(dependencies)));
}

import { createServer, type ServerOptions } from "./core/server.js";
import { type AccountStore, mountAccount } from "./modules/account/index.js";
import { type BookingStores, mountBooking } from "./modules/booking/index.js";
import { type MenuStores, mountMenu } from "./modules/menu/index.js";
import { mountOrders, type OrderStore } from "./modules/order/index.js";

export interface Stores extends MenuStores, BookingStores {
  accounts: AccountStore;
  orders: OrderStore;
}

export async function createApp(options: ServerOptions, stores: Stores) {
  const api = await createServer(options);

  api.get("/api/health", () => ({ status: "ok" }));

  mountAccount(api, stores.accounts);
  mountMenu(api, stores);
  mountBooking(api, stores);
  mountOrders(api, {
    orders: stores.orders,
    findDishes: (ids) => stores.dishes.list({ ids, sort: "menu" }),
  });

  return api;
}

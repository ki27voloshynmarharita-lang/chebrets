import { createApp } from "./app.js";
import { readConfig } from "./core/config.js";
import { connectDatabase, disconnectDatabase } from "./core/database.js";
import { accountStore } from "./modules/account/index.js";
import { bookingStore, tableStore } from "./modules/booking/index.js";
import { categoryStore, dishStore } from "./modules/menu/index.js";
import { orderStore } from "./modules/order/index.js";

const config = readConfig();

await connectDatabase(config.databaseUrl);

const app = await createApp(config, {
  accounts: accountStore,
  categories: categoryStore,
  dishes: dishStore,
  tables: tableStore,
  bookings: bookingStore,
  orders: orderStore,
});

async function shutDown(): Promise<void> {
  await app.close();
  await disconnectDatabase();
}

process.once("SIGTERM", () => void shutDown());
process.once("SIGINT", () => void shutDown());

await app.listen({ port: config.port, host: "0.0.0.0" });

import type { Api } from "../../core/server.js";

import { createBookingHandlers } from "./booking.handler.js";
import { bookingRoutes } from "./booking.route.js";
import { createBookingService } from "./booking.service.js";
import type { BookingStore } from "./booking.store.js";
import { createTableHandlers } from "./table.handler.js";
import { tableRoutes } from "./table.route.js";
import { createTableService } from "./table.service.js";
import type { TableStore } from "./table.store.js";

export { bookingStore, type BookingStore } from "./booking.store.js";
export { tableStore, type TableStore } from "./table.store.js";

export interface BookingStores {
  bookings: BookingStore;
  tables: TableStore;
}

export function mountBooking(api: Api, { bookings, tables }: BookingStores): void {
  const service = createBookingService({ bookings, tables, now: () => new Date() });

  tableRoutes(api, createTableHandlers(createTableService(tables)));
  bookingRoutes(api, createBookingHandlers(service));
}

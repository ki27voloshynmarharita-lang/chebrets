import {
  bookingDayQuerySchema,
  bookingInputSchema,
  bookingStatusSchema,
  idParamsSchema,
  rescheduleSchema,
  visitQuerySchema,
} from "@chebrets/contracts";

import { signedIn, staffOnly } from "../../core/access.js";
import type { Api } from "../../core/server.js";

import type { BookingHandlers } from "./booking.handler.js";

const COLLECTION = "/api/bookings";
const ITEM = "/api/bookings/:id";

export function bookingRoutes(api: Api, handlers: BookingHandlers): void {
  api.get("/api/availability", { schema: { querystring: visitQuerySchema } }, ({ query }) => handlers.offers(query));

  api.get("/api/staff/bookings", { onRequest: staffOnly, schema: { querystring: bookingDayQuerySchema } }, ({ query }) =>
    handlers.listOn(query.date),
  );

  api.get(COLLECTION, { onRequest: signedIn }, ({ user }) => handlers.listOwn(user));

  api.post(COLLECTION, { onRequest: signedIn, schema: { body: bookingInputSchema } }, ({ user, body }, reply) =>
    handlers.create(user, body, reply),
  );

  api.get(ITEM, { onRequest: signedIn, schema: { params: idParamsSchema } }, (request) => handlers.find(request));

  api.put(ITEM, { onRequest: signedIn, schema: { params: idParamsSchema, body: rescheduleSchema } }, (request) =>
    handlers.reschedule(request, request.body),
  );

  api.patch(`${ITEM}/status`, { onRequest: signedIn, schema: { params: idParamsSchema, body: bookingStatusSchema } }, (request) =>
    handlers.changeStatus(request, request.body.status),
  );
}

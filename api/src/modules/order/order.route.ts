import { idParamsSchema, orderInputSchema, orderQuerySchema, orderStatusSchema, pageQuerySchema } from "@chebrets/contracts";

import { signedIn, staffOnly } from "../../core/access.js";
import type { Api } from "../../core/server.js";

import type { OrderHandlers } from "./order.handler.js";

const COLLECTION = "/api/orders";
const ITEM = "/api/orders/:id";

export function orderRoutes(api: Api, handlers: OrderHandlers): void {
  api.get("/api/staff/orders", { onRequest: staffOnly, schema: { querystring: orderQuerySchema } }, ({ query }) => handlers.listAll(query));

  api.get(COLLECTION, { onRequest: signedIn, schema: { querystring: pageQuerySchema } }, ({ user, query }) =>
    handlers.listOwn(user, query),
  );

  api.post(COLLECTION, { onRequest: signedIn, schema: { body: orderInputSchema } }, ({ user, body }, reply) =>
    handlers.place(user, body, reply),
  );

  api.get(ITEM, { onRequest: signedIn, schema: { params: idParamsSchema } }, (request) => handlers.find(request));

  api.patch(`${ITEM}/status`, { onRequest: signedIn, schema: { params: idParamsSchema, body: orderStatusSchema } }, (request) =>
    handlers.changeStatus(request, request.body.status),
  );
}

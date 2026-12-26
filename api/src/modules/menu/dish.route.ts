import { dishInputSchema, dishQuerySchema, idParamsSchema } from "@chebrets/contracts";

import { staffOnly } from "../../core/access.js";
import type { Api } from "../../core/server.js";

import type { DishHandlers } from "./dish.handler.js";

const COLLECTION = "/api/dishes";
const ITEM = "/api/dishes/:id";

export function dishRoutes(api: Api, handlers: DishHandlers): void {
  api.get(COLLECTION, { schema: { querystring: dishQuerySchema } }, ({ query }) => handlers.list(query));

  api.get(ITEM, { schema: { params: idParamsSchema } }, ({ params }) => handlers.find(params.id));

  api.post(COLLECTION, { onRequest: staffOnly, schema: { body: dishInputSchema } }, ({ body }, reply) => handlers.create(body, reply));

  api.put(ITEM, { onRequest: staffOnly, schema: { params: idParamsSchema, body: dishInputSchema } }, ({ params, body }) =>
    handlers.update(params.id, body),
  );

  api.delete(ITEM, { onRequest: staffOnly, schema: { params: idParamsSchema } }, ({ params }, reply) => handlers.remove(params.id, reply));
}

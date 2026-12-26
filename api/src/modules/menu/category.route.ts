import { categoryInputSchema, idParamsSchema } from "@chebrets/contracts";

import { staffOnly } from "../../core/access.js";
import type { Api } from "../../core/server.js";

import type { CategoryHandlers } from "./category.handler.js";

const COLLECTION = "/api/categories";
const ITEM = "/api/categories/:id";

export function categoryRoutes(api: Api, handlers: CategoryHandlers): void {
  api.get(COLLECTION, () => handlers.list());

  api.post(COLLECTION, { onRequest: staffOnly, schema: { body: categoryInputSchema } }, ({ body }, reply) => handlers.create(body, reply));

  api.put(ITEM, { onRequest: staffOnly, schema: { params: idParamsSchema, body: categoryInputSchema } }, ({ params, body }) =>
    handlers.update(params.id, body),
  );

  api.delete(ITEM, { onRequest: staffOnly, schema: { params: idParamsSchema } }, ({ params }, reply) => handlers.remove(params.id, reply));
}

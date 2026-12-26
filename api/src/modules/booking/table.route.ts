import { idParamsSchema, tableInputSchema } from "@chebrets/contracts";

import { staffOnly } from "../../core/access.js";
import type { Api } from "../../core/server.js";

import type { TableHandlers } from "./table.handler.js";

const COLLECTION = "/api/tables";
const ITEM = "/api/tables/:id";

export function tableRoutes(api: Api, handlers: TableHandlers): void {
  api.get(COLLECTION, { onRequest: staffOnly }, () => handlers.list());

  api.post(COLLECTION, { onRequest: staffOnly, schema: { body: tableInputSchema } }, ({ body }, reply) => handlers.create(body, reply));

  api.put(ITEM, { onRequest: staffOnly, schema: { params: idParamsSchema, body: tableInputSchema } }, ({ params, body }) =>
    handlers.update(params.id, body),
  );

  api.delete(ITEM, { onRequest: staffOnly, schema: { params: idParamsSchema } }, ({ params }, reply) => handlers.remove(params.id, reply));
}

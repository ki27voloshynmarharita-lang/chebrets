import { credentialsSchema, registrationSchema } from "@chebrets/contracts";

import type { Api } from "../../core/server.js";

import type { AccountHandlers } from "./account.handler.js";

const guessingLimit = { rateLimit: { max: 10, timeWindow: "15 minutes" } };

export function accountRoutes(api: Api, handlers: AccountHandlers): void {
  api.post("/api/account/register", { config: guessingLimit, schema: { body: registrationSchema } }, ({ body }, reply) =>
    handlers.register(body, reply),
  );

  api.post("/api/account/sign-in", { config: guessingLimit, schema: { body: credentialsSchema } }, ({ body }) => handlers.signIn(body));
}

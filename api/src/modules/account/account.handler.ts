import type { Credentials, Registration } from "@chebrets/contracts";
import type { FastifyReply } from "fastify";

import type { AccountService } from "./account.service.js";

export function createAccountHandlers(service: AccountService) {
  return {
    signIn: (credentials: Credentials) => service.signIn(credentials),

    async register(registration: Registration, reply: FastifyReply) {
      const session = await service.register(registration);

      return reply.code(201).send(session);
    },
  };
}

export type AccountHandlers = ReturnType<typeof createAccountHandlers>;

import type { TableInput } from "@chebrets/contracts";
import type { FastifyReply } from "fastify";

import type { TableService } from "./table.service.js";

export function createTableHandlers(service: TableService) {
  return {
    list: () => service.list(),
    update: (id: string, input: TableInput) => service.update(id, input),

    async create(input: TableInput, reply: FastifyReply) {
      const table = await service.create(input);

      return reply.code(201).send(table);
    },

    async remove(id: string, reply: FastifyReply) {
      await service.remove(id);

      return reply.code(204).send();
    },
  };
}

export type TableHandlers = ReturnType<typeof createTableHandlers>;

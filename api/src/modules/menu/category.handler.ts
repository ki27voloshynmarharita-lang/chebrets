import type { CategoryInput } from "@chebrets/contracts";
import type { FastifyReply } from "fastify";

import type { CategoryService } from "./category.service.js";

export function createCategoryHandlers(service: CategoryService) {
  return {
    list: () => service.list(),
    update: (id: string, input: CategoryInput) => service.update(id, input),

    async create(input: CategoryInput, reply: FastifyReply) {
      const category = await service.create(input);

      return reply.code(201).send(category);
    },

    async remove(id: string, reply: FastifyReply) {
      await service.remove(id);

      return reply.code(204).send();
    },
  };
}

export type CategoryHandlers = ReturnType<typeof createCategoryHandlers>;

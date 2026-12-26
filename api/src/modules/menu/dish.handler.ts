import type { DishInput, DishQuery } from "@chebrets/contracts";
import type { FastifyReply } from "fastify";

import type { DishService } from "./dish.service.js";

export function createDishHandlers(service: DishService) {
  return {
    list: (query: DishQuery) => service.list(query),
    find: (id: string) => service.find(id),
    update: (id: string, input: DishInput) => service.update(id, input),

    async create(input: DishInput, reply: FastifyReply) {
      const dish = await service.create(input);

      return reply.code(201).send(dish);
    },

    async remove(id: string, reply: FastifyReply) {
      await service.remove(id);

      return reply.code(204).send();
    },
  };
}

export type DishHandlers = ReturnType<typeof createDishHandlers>;

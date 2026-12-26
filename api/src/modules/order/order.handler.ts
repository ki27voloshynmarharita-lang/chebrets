import type { OrderInput, OrderQuery, OrderStatus, PageQuery, Viewer } from "@chebrets/contracts";
import type { FastifyReply } from "fastify";

import type { OrderService } from "./order.service.js";

interface OrderRequest {
  user: Viewer;
  params: { id: string };
}

export function createOrderHandlers(service: OrderService) {
  return {
    listOwn: (viewer: Viewer, query: PageQuery) => service.listOwn(viewer, query),
    listAll: (query: OrderQuery) => service.listAll(query),
    find: ({ user, params }: OrderRequest) => service.find(user, params.id),
    changeStatus: ({ user, params }: OrderRequest, status: OrderStatus) => service.changeStatus(user, params.id, status),

    async place(viewer: Viewer, input: OrderInput, reply: FastifyReply) {
      const order = await service.place(viewer, input);

      return reply.code(201).send(order);
    },
  };
}

export type OrderHandlers = ReturnType<typeof createOrderHandlers>;

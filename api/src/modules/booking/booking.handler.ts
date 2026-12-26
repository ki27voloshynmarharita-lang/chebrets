import type { BookingInput, BookingStatus, Reschedule, Viewer, VisitQuery } from "@chebrets/contracts";
import type { FastifyReply } from "fastify";

import type { BookingService } from "./booking.service.js";

interface BookingRequest {
  user: Viewer;
  params: { id: string };
}

export function createBookingHandlers(service: BookingService) {
  return {
    offers: (visit: VisitQuery) => service.offers(visit),
    listOwn: (viewer: Viewer) => service.listOwn(viewer),
    listOn: (date: string) => service.listOn(date),
    find: ({ user, params }: BookingRequest) => service.find(user, params.id),
    reschedule: ({ user, params }: BookingRequest, visit: Reschedule) => service.reschedule(user, params.id, visit),
    changeStatus: ({ user, params }: BookingRequest, status: BookingStatus) => service.changeStatus(user, params.id, status),

    async create(viewer: Viewer, input: BookingInput, reply: FastifyReply) {
      const booking = await service.create(viewer, input);

      return reply.code(201).send(booking);
    },
  };
}

export type BookingHandlers = ReturnType<typeof createBookingHandlers>;

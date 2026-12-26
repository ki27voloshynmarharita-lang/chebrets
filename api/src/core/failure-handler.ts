import type { FastifyError, FastifyReply, FastifyRequest } from "fastify";

import { Failure } from "./failure.js";

const TOO_MANY_REQUESTS = 429;

function toFailure(error: FastifyError | Failure): Failure {
  if (error instanceof Failure) {
    return error;
  }
  if (error.statusCode === TOO_MANY_REQUESTS) {
    return new Failure("RATE_LIMITED", "Забагато спроб. Спробуйте за кілька хвилин");
  }
  if (error.statusCode !== undefined && error.statusCode < 500) {
    return new Failure("VALIDATION", "Некоректний запит");
  }

  return new Failure("INTERNAL", "Помилка сервера. Спробуйте пізніше");
}

export function handleFailure(error: FastifyError | Failure, request: FastifyRequest, reply: FastifyReply) {
  const failure = toFailure(error);

  if (failure.failureCode === "INTERNAL") {
    request.log.error(error);
  }

  return reply.code(error.statusCode ?? failure.statusCode).send(failure.toBody());
}

export function handleUnknownRoute(): never {
  throw new Failure("NOT_FOUND", "Такої адреси немає");
}

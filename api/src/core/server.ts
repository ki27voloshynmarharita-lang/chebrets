import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import jwt from "@fastify/jwt";
import rateLimit from "@fastify/rate-limit";
import fastify from "fastify";

import { tokenOptions } from "./access.js";
import type { Config } from "./config.js";
import { handleFailure, handleUnknownRoute } from "./failure-handler.js";
import { compileZodValidator, type ZodProvider } from "./validation.js";

const BODY_LIMIT_BYTES = 64 * 1024;
const PRIVATE_PROXIES = ["loopback", "linklocal", "uniquelocal", "100.64.0.0/10"];

export type ServerOptions = Pick<Config, "jwtSecret" | "webOrigins">;

export async function createServer({ jwtSecret, webOrigins }: ServerOptions) {
  const server = fastify({
    logger: { level: "info", redact: ["req.headers.authorization"] },
    bodyLimit: BODY_LIMIT_BYTES,
    trustProxy: PRIVATE_PROXIES,
  }).withTypeProvider<ZodProvider>();

  server.setValidatorCompiler(compileZodValidator);
  server.setErrorHandler(handleFailure);
  server.setNotFoundHandler(handleUnknownRoute);

  await server.register(helmet);
  await server.register(cors, { origin: webOrigins, methods: ["GET", "POST", "PUT", "PATCH", "DELETE"] });
  await server.register(rateLimit, { global: false });
  await server.register(jwt, tokenOptions(jwtSecret));

  return server;
}

export type Api = Awaited<ReturnType<typeof createServer>>;

import type { Role, Viewer } from "@chebrets/contracts";
import type { FastifyRequest } from "fastify";

import { Failure } from "./failure.js";

interface TokenPayload {
  sub: string;
  role: Role;
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: TokenPayload;
    user: Viewer;
  }
}

export const tokenOptions = (secret: string) => ({
  secret,
  sign: { algorithm: "HS256" as const, expiresIn: "1d" },
  verify: { algorithms: ["HS256" as const] },
  formatUser: ({ sub, role }: TokenPayload): Viewer => ({ id: sub, role }),
});

export async function signedIn(request: FastifyRequest): Promise<void> {
  try {
    await request.jwtVerify();
  } catch {
    throw new Failure("UNAUTHORIZED", "Увійдіть, щоб продовжити");
  }
}

export async function staffOnly(request: FastifyRequest): Promise<void> {
  await signedIn(request);

  if (request.user.role !== "staff") {
    throw new Failure("FORBIDDEN", "Ця дія доступна лише персоналу");
  }
}

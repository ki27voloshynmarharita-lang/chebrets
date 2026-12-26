import type { Role } from "./account.js";

export const ORDER_STATUSES = ["placed", "cooking", "ready", "handed", "cancelled"] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

const MOVES: Record<Role, Record<OrderStatus, readonly OrderStatus[]>> = {
  guest: { placed: ["cancelled"], cooking: [], ready: [], handed: [], cancelled: [] },
  staff: { placed: ["cooking", "cancelled"], cooking: ["ready", "cancelled"], ready: ["handed"], handed: [], cancelled: [] },
};

export function orderMoves(status: OrderStatus, role: Role): readonly OrderStatus[] {
  return MOVES[role][status];
}

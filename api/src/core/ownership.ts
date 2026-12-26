import type { Viewer } from "@chebrets/contracts";

import { Failure } from "./failure.js";

export interface Owned<Item> {
  guestId: string;
  item: Item;
}

export function visibleTo<Item>(viewer: Viewer, record: Owned<Item> | null): Item {
  if (!record || (viewer.role !== "staff" && record.guestId !== viewer.id)) {
    throw new Failure("NOT_FOUND", "Запис не знайдено");
  }

  return record.item;
}

interface StatusMoves<Status> {
  allowed: readonly Status[];
  staffAllowed: readonly Status[];
}

export function ensureMove<Status>(next: Status, { allowed, staffAllowed }: StatusMoves<Status>): void {
  if (allowed.includes(next)) {
    return;
  }
  if (staffAllowed.includes(next)) {
    throw new Failure("FORBIDDEN", "Цей крок виконує персонал закладу");
  }

  throw new Failure("CONFLICT", "Такий перехід статусу неможливий");
}

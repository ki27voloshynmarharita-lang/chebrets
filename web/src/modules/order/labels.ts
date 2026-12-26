import type { Fulfilment, OrderStatus } from "@chebrets/contracts";

import type { BadgeTone } from "../../ui";

export const FULFILMENT_LABELS: Record<Fulfilment, string> = {
  pickup: "Заберу в закладі",
  delivery: "Доставка",
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  placed: "Прийнято",
  cooking: "Готується",
  ready: "Готове",
  handed: "Видано",
  cancelled: "Скасовано",
};

export const ORDER_STATUS_TONES: Record<OrderStatus, BadgeTone> = {
  placed: "amber",
  cooking: "bloom",
  ready: "leaf",
  handed: "plain",
  cancelled: "alarm",
};

export const ORDER_MOVE_LABELS: Record<Exclude<OrderStatus, "placed" | "cancelled">, string> = {
  cooking: "Почати готувати",
  ready: "Готове",
  handed: "Видати",
};

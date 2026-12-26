import type { BookingStatus, Zone } from "@chebrets/contracts";

import type { BadgeTone } from "../../ui";

export const ZONE_LABELS: Record<Zone, string> = {
  hall: "Зала",
  terrace: "Тераса",
  bar: "Бар",
};

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  booked: "Очікуємо",
  seated: "Гості за столиком",
  finished: "Завершено",
  cancelled: "Скасовано",
  missed: "Не прийшли",
};

export const BOOKING_STATUS_TONES: Record<BookingStatus, BadgeTone> = {
  booked: "leaf",
  seated: "bloom",
  finished: "plain",
  cancelled: "alarm",
  missed: "amber",
};

export const BOOKING_MOVE_LABELS: Record<Exclude<BookingStatus, "booked" | "cancelled">, string> = {
  seated: "Гості прийшли",
  missed: "Не прийшли",
  finished: "Звільнити столик",
};

export const SEAT_FORMS = ["місце", "місця", "місць"] as const;
export const GUEST_FORMS = ["гість", "гості", "гостей"] as const;

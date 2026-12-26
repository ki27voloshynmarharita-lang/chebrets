import { addDays, type RestaurantClock } from "./restaurant-clock.js";

export const OPENS_AT = "10:00";
export const CLOSES_AT = "22:00";
export const SLOT_MINUTES = 30;
export const BOOKING_HORIZON_DAYS = 30;
export const VISIT_DURATIONS = [60, 90, 120, 150, 180] as const;

const MINUTES_IN_HOUR = 60;

export interface VisitTime {
  date: string;
  startTime: string;
  durationMinutes: number;
}

export interface SeatingIssue {
  field: keyof VisitTime;
  message: string;
}

function toMinutes(time: string): number {
  return Number(time.slice(0, 2)) * MINUTES_IN_HOUR + Number(time.slice(3));
}

function toTime(minutes: number): string {
  const hours = Math.floor(minutes / MINUTES_IN_HOUR);

  return [hours, minutes % MINUTES_IN_HOUR].map((part) => String(part).padStart(2, "0")).join(":");
}

function timesBetween(from: number, until: number): string[] {
  const count = Math.ceil((until - from) / SLOT_MINUTES);

  return Array.from({ length: count }, (_, index) => toTime(from + index * SLOT_MINUTES));
}

export const VISIT_START_TIMES = timesBetween(toMinutes(OPENS_AT), toMinutes(CLOSES_AT) - VISIT_DURATIONS[0] + SLOT_MINUTES);

export function visitEndTime({ startTime, durationMinutes }: Omit<VisitTime, "date">): string {
  return toTime(toMinutes(startTime) + durationMinutes);
}

export function slotsOf({ startTime, durationMinutes }: Omit<VisitTime, "date">): string[] {
  const start = toMinutes(startTime);

  return timesBetween(start, start + durationMinutes);
}

function dateIssue(date: string, today: string): SeatingIssue | null {
  if (date < today) {
    return { field: "date", message: "Ця дата вже минула" };
  }
  if (date > addDays(today, BOOKING_HORIZON_DAYS)) {
    return { field: "date", message: `Бронювати можна щонайбільше на ${BOOKING_HORIZON_DAYS} днів наперед` };
  }

  return null;
}

function hoursIssue(visit: VisitTime): SeatingIssue | null {
  if (!VISIT_START_TIMES.includes(visit.startTime)) {
    return { field: "startTime", message: `Візит починається з ${OPENS_AT} до ${VISIT_START_TIMES.at(-1) ?? OPENS_AT}, рівно або о пів` };
  }
  if (visitEndTime(visit) > CLOSES_AT) {
    return { field: "durationMinutes", message: `Візит має закінчитися до ${CLOSES_AT}` };
  }

  return null;
}

export function seatingIssue(visit: VisitTime, clock: RestaurantClock): SeatingIssue | null {
  const issue = dateIssue(visit.date, clock.date) ?? hoursIssue(visit);

  if (!issue && visit.date === clock.date && visit.startTime <= clock.time) {
    return { field: "startTime", message: "Цей час уже минув" };
  }

  return issue;
}

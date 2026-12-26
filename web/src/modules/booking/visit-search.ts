import { fieldMessages, restaurantClock, seatingIssue, type Visit, visitQuerySchema } from "@chebrets/contracts";

import type { FormProblem } from "../../lib";

export interface VisitValues {
  date: string;
  startTime: string;
  durationMinutes: string;
  guests: string;
}

export interface VisitSearch {
  values: VisitValues;
  visit: Visit | null;
  problem: FormProblem | null;
}

const PROBLEM_MESSAGE = "На такий час забронювати не вийде";

const defaultVisit = (): VisitValues => ({
  date: restaurantClock(new Date()).date,
  startTime: "18:00",
  durationMinutes: "120",
  guests: "2",
});

const invalid = (values: VisitValues, fields: Record<string, string>): VisitSearch => ({
  values,
  visit: null,
  problem: { message: PROBLEM_MESSAGE, fields },
});

export function readVisitSearch(url: string, booked?: VisitValues): VisitSearch {
  const params = Object.fromEntries(new URL(url).searchParams);
  const values = { ...(booked ?? defaultVisit()), ...params };

  if (!booked && !("date" in params)) {
    return { values, visit: null, problem: null };
  }

  const parsed = visitQuerySchema.omit({ bookingId: true }).safeParse(values);

  if (!parsed.success) {
    return invalid(values, fieldMessages(parsed.error));
  }

  const issue = seatingIssue(parsed.data, restaurantClock(new Date()));

  return issue ? invalid(values, { [issue.field]: issue.message }) : { values, visit: parsed.data, problem: null };
}

import { z } from "zod";

export const FAILURE_CODES = [
  "VALIDATION",
  "UNAUTHORIZED",
  "FORBIDDEN",
  "NOT_FOUND",
  "CONFLICT",
  "PRICE_CHANGED",
  "RATE_LIMITED",
  "INTERNAL",
] as const;

export type FailureCode = (typeof FAILURE_CODES)[number];

export const failureSchema = z.object({
  error: z.object({
    code: z.enum(FAILURE_CODES),
    message: z.string(),
    fields: z.record(z.string(), z.string()).optional(),
  }),
});

export type FailureBody = z.infer<typeof failureSchema>;

export function fieldMessages(error: z.ZodError): Record<string, string> {
  const entries = error.issues.map((issue) => [issue.path.join("."), issue.message] as const);

  return Object.fromEntries(entries.toReversed());
}

import type { Visit } from "@chebrets/contracts";

const FIELDS = ["date", "startTime", "durationMinutes", "guests"] as const;

export function VisitInputs({ visit }: { visit: Visit }) {
  return FIELDS.map((name) => <input key={name} type="hidden" name={name} value={visit[name]} />);
}

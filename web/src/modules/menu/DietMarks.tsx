import type { Diet } from "@chebrets/contracts";

import { DIET_LABELS } from "./labels";

export function DietMarks({ diets }: { diets: Diet[] }) {
  if (diets.length === 0) {
    return null;
  }

  return (
    <ul aria-label="Позначки" className="flex flex-wrap gap-x-3 text-base text-bloom">
      {diets.map((diet) => (
        <li key={diet}>{DIET_LABELS[diet]}</li>
      ))}
    </ul>
  );
}

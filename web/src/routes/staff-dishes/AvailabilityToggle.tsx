import type { Dish } from "@chebrets/contracts";
import { useFetcher } from "react-router";

import type { FormProblem } from "../../lib";
import { Button } from "../../ui";

export function AvailabilityToggle({ dish }: { dish: Dish }) {
  const fetcher = useFetcher<FormProblem | null>();
  const sent = fetcher.formData?.get("isAvailable");
  const isAvailable = sent ? sent === "true" : dish.isAvailable;
  const label = isAvailable ? "Є сьогодні" : "Немає";

  return (
    <fetcher.Form method="post">
      <input type="hidden" name="id" value={dish.id} />
      <input type="hidden" name="isAvailable" value={String(!isAvailable)} />
      <Button
        type="submit"
        size="small"
        tone={isAvailable ? "leaf" : "quiet"}

        aria-label={`${label}: ${dish.title}`}
      >
        {label}
      </Button>
      {fetcher.data && (
        <p role="alert" className="text-base font-semibold text-alarm">
          {fetcher.data.message}
        </p>
      )}
    </fetcher.Form>
  );
}

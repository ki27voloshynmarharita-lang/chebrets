import type { OrderStatus } from "@chebrets/contracts";

import { ORDER_STATUS_LABELS } from "./labels";

const STEPS = ["placed", "cooking", "ready", "handed"] as const satisfies readonly OrderStatus[];

export function OrderSteps({ status }: { status: Exclude<OrderStatus, "cancelled"> }) {
  const current = STEPS.indexOf(status);

  return (
    <ol aria-label="Хід замовлення" className="grid grid-cols-4 gap-2">
      {STEPS.map((step, index) => (
        <li
          key={step}
          aria-current={index === current ? "step" : undefined}
          className={`border-t-4 pt-2 text-base ${index <= current ? "border-leaf font-semibold text-leaf" : "border-line text-muted"}`}
        >
          {ORDER_STATUS_LABELS[step]}
        </li>
      ))}
    </ol>
  );
}

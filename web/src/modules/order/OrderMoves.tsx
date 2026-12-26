import { type Order, orderMoves, type OrderStatus, type Role } from "@chebrets/contracts";
import { useFetcher } from "react-router";

import type { FormProblem } from "../../lib";
import { ConfirmAction, FormShell, SubmitButton } from "../../ui";

import { ORDER_MOVE_LABELS } from "./labels";

type ForwardStatus = keyof typeof ORDER_MOVE_LABELS;

const isForward = (status: OrderStatus): status is ForwardStatus => status in ORDER_MOVE_LABELS;

export function OrderMoves({ order, role }: { order: Order; role: Role }) {
  const fetcher = useFetcher<FormProblem | null>();
  const moves = orderMoves(order.status, role);

  return (
    <fetcher.Form method="post">
      <FormShell problem={fetcher.data} isBusy={fetcher.state !== "idle"}>
        <input type="hidden" name="id" value={order.id} />
        <div className="flex flex-wrap items-center gap-3">
          {moves.filter(isForward).map((status) => (
            <SubmitButton key={status} size="small" name="status" value={status}>
              {ORDER_MOVE_LABELS[status]}
            </SubmitButton>
          ))}
        </div>
      </FormShell>
    </fetcher.Form>
  );
}

export function CancelOrder({ order, role }: { order: Order; role: Role }) {
  if (!orderMoves(order.status, role).includes("cancelled")) {
    return null;
  }

  return (
    <ConfirmAction
      trigger="Скасувати"
      question="Скасувати замовлення?"
      details="Кухня не готуватиме його. Відновити скасоване замовлення не можна."
      values={{ id: order.id, status: "cancelled" }}
    />
  );
}

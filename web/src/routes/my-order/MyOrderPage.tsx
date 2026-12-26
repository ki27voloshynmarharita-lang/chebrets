import { useLoaderData } from "react-router";

import { formatMoment, useAutoRefresh } from "../../lib";
import { CancelOrder, FULFILMENT_LABELS, OrderBill, OrderStatusBadge, OrderSteps } from "../../modules/order";
import { ButtonLink, PageHeading } from "../../ui";

import type { loader } from "./loader";

export function MyOrderPage() {
  const order = useLoaderData<typeof loader>();
  const { status, fulfilment, address, comment } = order;

  useAutoRefresh(status !== "handed" && status !== "cancelled");

  return (
    <>
      <PageHeading
        title="Замовлення"
        lead={`Оформлено ${formatMoment(order.createdAt)}`}
        actions={<CancelOrder order={order} role="guest" />}
      />
      <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-8">
        {status === "cancelled" ? <OrderStatusBadge status={status} /> : <OrderSteps status={status} />}
        <p>
          {FULFILMENT_LABELS[fulfilment]}
          {address && `: ${address}`}
        </p>
        {comment && <p className="text-muted">Коментар: {comment}</p>}
        <div className="rounded-3xl bg-tint p-6">
          <OrderBill lines={order.lines} quote={order} fulfilment={fulfilment} />
        </div>
        <div>
          <ButtonLink to="/account/orders" tone="bare">
            До всіх замовлень
          </ButtonLink>
        </div>
      </div>
    </>
  );
}

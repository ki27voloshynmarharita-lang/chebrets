import type { Order } from "@chebrets/contracts";

import { formatMoment } from "../../lib";
import { CancelOrder, FULFILMENT_LABELS, OrderBill, OrderMoves, OrderStatusBadge } from "../../modules/order";

export function OrderTicket({ order }: { order: Order }) {
  const { status, contactName, contactPhone, fulfilment, address, comment } = order;

  return (
    <article className="grid h-full content-between gap-5 rounded-2xl border border-line bg-card p-5">
      <div className="grid gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-3xl">{formatMoment(order.createdAt)}</h2>
          <OrderStatusBadge status={status} />
        </div>
        <p>
          {contactName},{" "}
          <a href={`tel:${contactPhone}`} className="font-semibold text-leaf underline-offset-4 hover:underline">
            {contactPhone}
          </a>
        </p>
        <p className="wrap-anywhere">
          {FULFILMENT_LABELS[fulfilment]}
          {address && `: ${address}`}
        </p>
        {comment && <p className="wrap-anywhere text-muted">Коментар: {comment}</p>}
        <OrderBill lines={order.lines} quote={order} fulfilment={fulfilment} />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <OrderMoves order={order} role="staff" />
        <CancelOrder order={order} role="staff" />
      </div>
    </article>
  );
}

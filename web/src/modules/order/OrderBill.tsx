import type { Fulfilment, OrderedDish, OrderQuote } from "@chebrets/contracts";

import { formatMoney } from "../../lib";

interface OrderBillProps {
  lines: OrderedDish[];
  quote: OrderQuote;
  fulfilment: Fulfilment;
}

export function OrderBill({ lines, quote, fulfilment }: OrderBillProps) {
  return (
    <div>
      <ul className="grid gap-2">
        {lines.map(({ dishId, title, price, quantity }) => (
          <li key={dishId} className="flex justify-between gap-4">
            <span className="min-w-0">
              {title} <span className="text-muted">x {quantity}</span>
            </span>
            <span className="whitespace-nowrap tabular-nums">{formatMoney(price * quantity)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-4 grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-t border-line pt-4 tabular-nums [&_dd]:text-right">
        <dt>Страви</dt>
        <dd>{formatMoney(quote.subtotal)}</dd>
        {fulfilment === "delivery" && (
          <>
            <dt>Доставка</dt>
            <dd>{quote.deliveryFee === 0 ? "безкоштовно" : formatMoney(quote.deliveryFee)}</dd>
          </>
        )}
        <dt className="font-display text-2xl font-semibold">Разом</dt>
        <dd className="font-display text-2xl font-semibold">{formatMoney(quote.total)}</dd>
      </dl>
    </div>
  );
}

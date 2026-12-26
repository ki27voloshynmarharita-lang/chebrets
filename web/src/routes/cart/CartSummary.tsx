import { FREE_DELIVERY_FROM, type OrderedDish, quoteOrder } from "@chebrets/contracts";

import { formatMoney } from "../../lib";
import { ButtonLink } from "../../ui";

export function CartSummary({ lines, canOrder }: { lines: OrderedDish[]; canOrder: boolean }) {
  const { subtotal } = quoteOrder(lines, "pickup");
  const untilFree = FREE_DELIVERY_FROM - subtotal;

  return (
    <aside aria-label="Підсумок" className="grid content-start gap-4 self-start rounded-3xl bg-tint p-6">
      <p className="flex items-baseline justify-between gap-4 font-display text-3xl font-semibold">
        Страви <span>{formatMoney(subtotal)}</span>
      </p>
      <p className="text-muted">{untilFree > 0 ? `Ще ${formatMoney(untilFree)} до безкоштовної доставки` : "Доставка безкоштовна"}</p>
      {canOrder ? (
        <ButtonLink to="/checkout">Оформити замовлення</ButtonLink>
      ) : (
        <p className="font-semibold text-alarm">Приберіть страви, яких немає, щоб оформити замовлення</p>
      )}
    </aside>
  );
}

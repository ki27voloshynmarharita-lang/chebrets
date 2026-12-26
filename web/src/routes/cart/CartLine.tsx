import type { OrderedDish } from "@chebrets/contracts";
import { Link } from "react-router";

import { formatMoney } from "../../lib";
import { QuantityPicker } from "../../modules/cart";

export function CartLine({ line }: { line: OrderedDish }) {
  const { dishId, title, price, quantity } = line;

  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[minmax(0,1fr)_auto_6rem]">
      <div className="max-sm:row-span-2">
        <Link to={`/menu/${dishId}`} className="font-display text-2xl font-semibold underline-offset-4 hover:text-leaf hover:underline">
          {title}
        </Link>
        <p className="text-muted">{formatMoney(price)} за порцію</p>
      </div>
      <QuantityPicker dish={{ id: dishId, title, isAvailable: true }} />
      <p className="text-right font-semibold tabular-nums">{formatMoney(price * quantity)}</p>
    </li>
  );
}

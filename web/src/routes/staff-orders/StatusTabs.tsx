import { ORDER_STATUSES, type OrderStatus } from "@chebrets/contracts";
import { Link } from "react-router";

import { ORDER_STATUS_LABELS } from "../../modules/order";

export function StatusTabs({ current }: { current: OrderStatus | undefined }) {
  const tabs = [
    { to: "?", label: "Усі", status: undefined },
    ...ORDER_STATUSES.map((status) => ({ to: `?status=${status}`, label: ORDER_STATUS_LABELS[status], status })),
  ];

  return (
    <nav aria-label="Статус замовлення" className="mb-6 flex flex-wrap gap-2">
      {tabs.map(({ to, label, status }) => (
        <Link
          key={label}
          to={to}
          aria-current={status === current ? "page" : undefined}
          className="grid min-h-11 place-items-center rounded-full border border-edge px-4 transition-colors hover:border-leaf aria-[current=page]:border-leaf aria-[current=page]:bg-leaf-tint aria-[current=page]:font-semibold aria-[current=page]:text-leaf-strong"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

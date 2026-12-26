import type { Order } from "@chebrets/contracts";
import { Link, useLoaderData } from "react-router";

import { formatMoment, formatMoney } from "../../lib";
import { OrderStatusBadge } from "../../modules/order";
import { ButtonLink, Deferred, EmptyNote, PageHeading, Pager, Skeleton } from "../../ui";

import type { loader } from "./loader";

function OrderRow({ order }: { order: Order }) {
  return (
    <li className="relative grid gap-1 border-b border-line py-5 transition-colors hover:bg-tint sm:grid-cols-[minmax(0,1fr)_auto_7rem] sm:items-center sm:gap-6 sm:px-3">
      <div className="min-w-0">
        <h2 className="text-2xl">
          <Link to={`/account/orders/${order.id}`} className="after:absolute after:inset-0">
            {formatMoment(order.createdAt)}
          </Link>
        </h2>
        <p className="truncate text-muted">{order.lines.map(({ title }) => title).join(", ")}</p>
      </div>
      <OrderStatusBadge status={order.status} />
      <p className="font-semibold tabular-nums sm:text-right">{formatMoney(order.total)}</p>
    </li>
  );
}

export function MyOrdersPage() {
  const { orders } = useLoaderData<typeof loader>();

  return (
    <>
      <PageHeading title="Мої замовлення" />
      <Deferred resolve={orders} fallback={<Skeleton label="Завантажую замовлення" />}>
        {({ items, page, pageCount }) =>
          items.length === 0 ? (
            <EmptyNote title="Замовлень ще немає">
              <ButtonLink to="/menu">Обрати страви</ButtonLink>
            </EmptyNote>
          ) : (
            <>
              <ul>
                {items.map((order) => (
                  <OrderRow key={order.id} order={order} />
                ))}
              </ul>
              <Pager page={page} pageCount={pageCount} />
            </>
          )
        }
      </Deferred>
    </>
  );
}

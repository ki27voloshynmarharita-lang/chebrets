import { useLoaderData } from "react-router";

import { useAutoRefresh } from "../../lib";
import { Deferred, EmptyNote, PageHeading, Pager, Skeleton } from "../../ui";

import type { loader } from "./loader";
import { OrderTicket } from "./OrderTicket";
import { StatusTabs } from "./StatusTabs";

export function StaffOrdersPage() {
  const { status, orders } = useLoaderData<typeof loader>();

  useAutoRefresh(true);

  return (
    <>
      <PageHeading title="Замовлення" />
      <StatusTabs current={status} />
      <Deferred resolve={orders} fallback={<Skeleton label="Завантажую замовлення" rowClass="h-56" />}>
        {({ items, page, pageCount }) =>
          items.length === 0 ? (
            <EmptyNote title="Таких замовлень немає" />
          ) : (
            <>
              <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {items.map((order) => (
                  <li key={order.id} className="min-w-0">
                    <OrderTicket order={order} />
                  </li>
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

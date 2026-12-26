import { useLoaderData } from "react-router";

import { Deferred, EmptyNote, PageHeading, Skeleton } from "../../ui";

import type { loader } from "./loader";
import { TableForm } from "./TableForm";

export function StaffTablesPage() {
  const { tables } = useLoaderData<typeof loader>();

  return (
    <>
      <PageHeading title="Столики" />
      <Deferred resolve={tables} fallback={<Skeleton label="Завантажую столики" />}>
        {(items) => (
          <>
            <section aria-labelledby="new-table" className="mb-10 max-w-xl rounded-3xl bg-tint p-5">
              <h2 id="new-table" className="mb-3 text-3xl">
                Новий столик
              </h2>
              <TableForm key={items.length} />
            </section>
            {items.length === 0 ? (
              <EmptyNote title="Столиків ще немає" />
            ) : (
              <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {items.map((table) => (
                  <li key={table.id} className="min-w-0 rounded-2xl border border-line bg-card p-5">
                    <TableForm table={table} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </Deferred>
    </>
  );
}

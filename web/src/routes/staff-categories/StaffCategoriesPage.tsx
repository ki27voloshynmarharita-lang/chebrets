import { useLoaderData } from "react-router";

import { Deferred, EmptyNote, PageHeading, Skeleton } from "../../ui";

import { CategoryForm } from "./CategoryForm";
import type { loader } from "./loader";

export function StaffCategoriesPage() {
  const { categories } = useLoaderData<typeof loader>();

  return (
    <div className="max-w-3xl">
      <PageHeading title="Розділи меню" />
      <Deferred resolve={categories} fallback={<Skeleton label="Завантажую розділи" />}>
        {(items) => (
          <>
            <section aria-labelledby="new-category" className="mb-10 rounded-3xl bg-tint p-5">
              <h2 id="new-category" className="mb-3 text-3xl">
                Новий розділ
              </h2>
              <CategoryForm key={items.length} nextPosition={items.length + 1} />
            </section>
            {items.length === 0 ? (
              <EmptyNote title="Розділів ще немає" />
            ) : (
              <ul className="grid gap-6">
                {items.map((category) => (
                  <li key={category.id} className="border-b border-line pb-6">
                    <CategoryForm category={category} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </Deferred>
    </div>
  );
}

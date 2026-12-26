import { useLoaderData } from "react-router";

import { useBusy } from "../../lib";
import { QuantityPicker } from "../../modules/cart";
import { MenuFilters, MenuSections } from "../../modules/menu";
import { ButtonLink, Deferred, EmptyNote, PageHeading, Skeleton } from "../../ui";

import type { loader } from "./loader";

export function MenuPage() {
  const { filter, categories, dishes } = useLoaderData<typeof loader>();
  const isBusy = useBusy("GET");

  return (
    <>
      <PageHeading title="Меню" />
      <MenuFilters categories={categories} filter={filter} />
      <div aria-busy={isBusy} className="transition-opacity aria-busy:opacity-50">
        <Deferred resolve={dishes} fallback={<Skeleton label="Завантажую меню" rows={6} />}>
          {(found) =>
            found.length === 0 ? (
              <EmptyNote title="Таких страв у меню немає">
                <ButtonLink to="/menu" tone="quiet">
                  Показати все меню
                </ButtonLink>
              </EmptyNote>
            ) : (
              <MenuSections
                categories={categories}
                dishes={found}
                isGrouped={filter.sort === "menu"}
                renderAction={(dish) => <QuantityPicker dish={dish} />}
              />
            )
          }
        </Deferred>
      </div>
    </>
  );
}

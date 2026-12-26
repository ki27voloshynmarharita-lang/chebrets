import { useLoaderData } from "react-router";

import { MenuFilters } from "../../modules/menu";
import { ButtonLink, Deferred, EmptyNote, PageHeading, Skeleton } from "../../ui";

import { DishRow } from "./DishRow";
import type { loader } from "./loader";

export function StaffDishesPage() {
  const { filter, categories, dishes } = useLoaderData<typeof loader>();
  const titles = new Map(categories.map(({ id, title }) => [id, title]));

  return (
    <>
      <PageHeading title="Страви" actions={<ButtonLink to="/staff/dishes/new">Додати страву</ButtonLink>} />
      <MenuFilters categories={categories} filter={filter} />
      <Deferred resolve={dishes} fallback={<Skeleton label="Завантажую страви" rows={6} />}>
        {(found) =>
          found.length === 0 ? (
            <EmptyNote title="Таких страв немає" />
          ) : (
            <ul>
              {found.map((dish) => (
                <DishRow key={dish.id} dish={dish} categoryTitle={titles.get(dish.categoryId)} />
              ))}
            </ul>
          )
        }
      </Deferred>
    </>
  );
}

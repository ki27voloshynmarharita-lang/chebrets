import type { Dish } from "@chebrets/contracts";
import { useLoaderData } from "react-router";

import { useBusy } from "../../lib";
import { VisitForm } from "../../modules/booking";
import { QuantityPicker } from "../../modules/cart";
import { MenuEntry } from "../../modules/menu";
import { ButtonLink, Deferred, Skeleton, Sprig } from "../../ui";

import type { loader } from "./loader";

const PREVIEW_SIZE = 6;

const toPreview = (dishes: Dish[]) => dishes.filter(({ isAvailable }) => isAvailable).slice(0, PREVIEW_SIZE);

export function HomePage() {
  const { visit, dishes } = useLoaderData<typeof loader>();
  const isBusy = useBusy("GET");

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-14">
      <title>Чебрець - меню, столики, замовлення</title>
      <section className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6">
        <div className="animate-rise">
          <h1 className="text-6xl sm:text-8xl lg:text-9xl">
            Борщ, вареники <span className="text-bloom">{"і\u00a0дрібка чебрецю"}</span>
          </h1>
          <p className="mt-5 max-w-prose text-xl text-muted">Українська кухня без поспіху. Забронюйте столик або замовте страви додому.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink to="/menu">Переглянути меню</ButtonLink>
            <ButtonLink to="/booking" tone="quiet">
              Забронювати столик
            </ButtonLink>
          </div>
        </div>
        <Sprig className="hidden h-96 text-bloom md:block" />
      </section>

      <section aria-labelledby="visit-title" className="rounded-3xl bg-tint p-5 sm:p-8">
        <h2 id="visit-title" className="mb-5 text-4xl">
          Коли вас чекати?
        </h2>
        <VisitForm action="/booking" values={visit} problem={null} isBusy={isBusy} />
      </section>

      <section aria-labelledby="dishes-title">
        <h2 id="dishes-title" className="text-4xl">
          Кілька страв із меню
        </h2>
        <Deferred resolve={dishes} fallback={<Skeleton label="Завантажую страви" />}>
          {(menu) => (
            <ul className="grid gap-x-10 md:grid-cols-2">
              {toPreview(menu).map((dish) => (
                <li key={dish.id} className="min-w-0">
                  <MenuEntry dish={dish} action={<QuantityPicker dish={dish} />} />
                </li>
              ))}
            </ul>
          )}
        </Deferred>
      </section>
    </div>
  );
}

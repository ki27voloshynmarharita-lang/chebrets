import { ViewTransition } from "react";
import { useLoaderData } from "react-router";

import { formatMoney } from "../../lib";
import { QuantityPicker } from "../../modules/cart";
import { DietMarks } from "../../modules/menu";
import { ButtonLink, Sprig } from "../../ui";

import type { loader } from "./loader";

export function DishPage() {
  const dish = useLoaderData<typeof loader>();

  return (
    <article className="grid items-center gap-10 md:grid-cols-2">
      <title>{`${dish.title} - Чебрець`}</title>
      {dish.photoUrl ? (
        <img src={dish.photoUrl} alt={dish.title} width={800} height={600} className="aspect-4/3 w-full rounded-3xl bg-tint object-cover" />
      ) : (
        <div className="grid aspect-4/3 place-items-center rounded-3xl bg-leaf-tint max-md:hidden">
          <Sprig className="h-2/3 text-bloom" />
        </div>
      )}
      <div className="grid min-w-0 justify-items-start gap-5">
        <ViewTransition name={`dish-${dish.id}`} share="auto">
          <h1 className="text-5xl sm:text-6xl">{dish.title}</h1>
        </ViewTransition>
        <p className="text-xl text-muted">{dish.description}</p>
        <DietMarks diets={dish.diets} />
        <p className="font-display text-4xl font-semibold text-leaf">
          {formatMoney(dish.price)} <span className="text-2xl text-muted">/ {dish.weightGrams} г</span>
        </p>
        <QuantityPicker dish={dish} />
        <ButtonLink to="/menu" tone="bare">
          До всього меню
        </ButtonLink>
      </div>
    </article>
  );
}

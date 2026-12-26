import type { Dish } from "@chebrets/contracts";
import { type ReactNode, ViewTransition } from "react";
import { Link } from "react-router";

import { formatMoney } from "../../lib";

import { DietMarks } from "./DietMarks";

interface MenuEntryProps {
  dish: Dish;
  action: ReactNode;
}

export function MenuEntry({ dish, action }: MenuEntryProps) {
  return (
    <article className="grid h-full grid-cols-[minmax(0,1fr)_auto] grid-rows-[auto_1fr] gap-x-4 gap-y-1 border-b border-line py-5">
      <div className="col-span-2 flex min-w-0 items-baseline gap-2">
        <ViewTransition name={`dish-${dish.id}`} share="auto">
          <h3 className="min-w-0 text-2xl">
            <Link to={`/menu/${dish.id}`} className="underline-offset-4 hover:text-leaf hover:underline">
              {dish.title}
            </Link>
          </h3>
        </ViewTransition>
        <span aria-hidden="true" className="min-w-4 flex-1 border-b-2 border-dotted border-edge" />
        <span className="font-display text-2xl font-semibold whitespace-nowrap">{formatMoney(dish.price)}</span>
      </div>
      <div className="min-w-0">
        <p className="text-muted">
          {dish.description} {`${dish.weightGrams}\u00a0г`}
        </p>
        <DietMarks diets={dish.diets} />
      </div>
      <div className="self-end">{action}</div>
    </article>
  );
}

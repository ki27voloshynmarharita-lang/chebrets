import type { Dish } from "@chebrets/contracts";

import { formatMoney } from "../../lib";
import { ButtonLink, ConfirmAction } from "../../ui";

import { AvailabilityToggle } from "./AvailabilityToggle";

export function DishRow({ dish, categoryTitle }: { dish: Dish; categoryTitle: string | undefined }) {
  return (
    <li className="grid gap-3 border-b border-line py-4 lg:grid-cols-[minmax(0,1fr)_7rem_auto] lg:items-center lg:gap-6">
      <div className="min-w-0">
        <h2 className="text-2xl">{dish.title}</h2>
        <p className="text-muted">
          {categoryTitle}, {dish.weightGrams} г
        </p>
      </div>
      <p className="font-semibold tabular-nums lg:text-right">{formatMoney(dish.price)}</p>
      <div className="flex flex-wrap items-center gap-3">
        <AvailabilityToggle dish={dish} />
        <ButtonLink to={`/staff/dishes/${dish.id}`} tone="quiet" size="small" aria-label={`Змінити: ${dish.title}`}>
          Змінити
        </ButtonLink>
        <ConfirmAction
          trigger="Видалити"
          question={`Видалити «${dish.title}»?`}
          details="Страва зникне з меню. Оформлені замовлення не зміняться."
          values={{ intent: "remove", id: dish.id }}
        />
      </div>
    </li>
  );
}

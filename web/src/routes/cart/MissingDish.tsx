import type { Dish } from "@chebrets/contracts";

import { useQuantity } from "../../modules/cart";
import { Button } from "../../ui";

export function MissingDish({ dishId, dish }: { dishId: string; dish: Dish | undefined }) {
  const { setQuantity } = useQuantity(dishId);

  return (
    <li className="flex flex-wrap items-center justify-between gap-3">
      <span>{dish ? `${dish.title}: сьогодні немає` : "Цієї страви вже немає в меню"}</span>
      <Button
        size="small"
        tone="quiet"
        onClick={() => {
          setQuantity(0);
        }}
      >
        Прибрати
      </Button>
    </li>
  );
}

import { type Dish, MAX_LINE_QUANTITY } from "@chebrets/contracts";

import { Badge, Button } from "../../ui";

import { useQuantity } from "./use-cart";

export function QuantityPicker({ dish }: { dish: Pick<Dish, "id" | "title" | "isAvailable"> }) {
  const { quantity, setQuantity } = useQuantity(dish.id);

  if (!dish.isAvailable && quantity === 0) {
    return <Badge>Сьогодні немає</Badge>;
  }

  if (quantity === 0) {
    return (
      <Button
        size="small"
        tone="quiet"
        aria-label={`Додати в кошик: ${dish.title}`}
        onClick={() => {
          setQuantity(1);
        }}
      >
        До кошика
      </Button>
    );
  }

  return (
    <div role="group" aria-label={`Кількість: ${dish.title}`} className="flex items-center gap-2">
      <Button
        size="small"
        tone="quiet"
        aria-label={quantity === 1 ? "Прибрати з кошика" : "Менше на одну"}
        onClick={() => {
          setQuantity(quantity - 1);
        }}
      >
        -
      </Button>
      <output aria-live="polite" className="min-w-6 text-center font-semibold tabular-nums">
        {quantity}
      </output>
      <Button
        size="small"
        tone="quiet"
        aria-label="Більше на одну"
        disabled={!dish.isAvailable || quantity >= MAX_LINE_QUANTITY}
        onClick={() => {
          setQuantity(quantity + 1);
        }}
      >
        +
      </Button>
    </div>
  );
}

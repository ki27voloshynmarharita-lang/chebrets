import type { Dish, OrderedDish } from "@chebrets/contracts";

import type { CartLines } from "./cart-slice";

export interface PricedCart {
  lines: OrderedDish[];
  missing: CartLines;
}

export function priceCart(cart: CartLines, dishes: Dish[]): PricedCart {
  const available = new Map(dishes.filter(({ isAvailable }) => isAvailable).map((dish) => [dish.id, dish]));

  const lines = cart.flatMap(({ dishId, quantity }) => {
    const dish = available.get(dishId);

    return dish ? [{ dishId, quantity, title: dish.title, price: dish.price }] : [];
  });

  return { lines, missing: cart.filter(({ dishId }) => !available.has(dishId)) };
}

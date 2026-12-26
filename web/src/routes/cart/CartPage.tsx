import { useLoaderData } from "react-router";

import { priceCart, useCartLines } from "../../modules/cart";
import { ButtonLink, EmptyNote, PageHeading } from "../../ui";

import { CartLine } from "./CartLine";
import { CartSummary } from "./CartSummary";
import type { loader } from "./loader";
import { MissingDish } from "./MissingDish";

export function CartPage() {
  const { dishes } = useLoaderData<typeof loader>();
  const cart = useCartLines();
  const { lines, missing } = priceCart(cart, dishes);

  if (cart.length === 0) {
    return (
      <>
        <PageHeading title="Кошик" />
        <EmptyNote title="У кошику поки порожньо">
          <ButtonLink to="/menu">Обрати страви</ButtonLink>
        </EmptyNote>
      </>
    );
  }

  return (
    <>
      <PageHeading title="Кошик" />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div>
          {missing.length > 0 && (
            <ul aria-label="Недоступні страви" className="mb-4 grid gap-3 rounded-2xl bg-amber-tint p-4 text-amber">
              {missing.map(({ dishId }) => (
                <MissingDish key={dishId} dishId={dishId} dish={dishes.find(({ id }) => id === dishId)} />
              ))}
            </ul>
          )}
          <ul aria-label="Страви в кошику">
            {lines.map((line) => (
              <CartLine key={line.dishId} line={line} />
            ))}
          </ul>
        </div>
        <CartSummary lines={lines} canOrder={missing.length === 0} />
      </div>
    </>
  );
}

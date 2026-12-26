import type { OrderLine } from "@chebrets/contracts";
import { useDispatch, useSelector } from "react-redux";

import { type CartState, quantitySet } from "./cart-slice";

export const useCartLines = () => useSelector(({ cart }: CartState) => cart);

export function useQuantity(dishId: string) {
  const dispatch = useDispatch();
  const quantity = useSelector(({ cart }: CartState) => cart.find((line) => line.dishId === dishId)?.quantity ?? 0);

  const setQuantity = (next: OrderLine["quantity"]) => {
    dispatch(quantitySet({ dishId, quantity: next }));
  };

  return { quantity, setQuantity };
}

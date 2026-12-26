import { MAX_LINE_QUANTITY, MAX_ORDER_LINES, type OrderLine } from "@chebrets/contracts";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { z } from "zod";

import type { AppStore, SharedState } from "../../lib";

export type CartLines = OrderLine[];

export interface CartState extends SharedState {
  cart: CartLines;
}

export const storedCartSchema = z
  .array(z.object({ dishId: z.string(), quantity: z.number().int().min(1).max(MAX_LINE_QUANTITY) }))
  .max(MAX_ORDER_LINES);

const cartSlice = createSlice({
  name: "cart",
  initialState: (): CartLines => [],
  reducers: {
    quantitySet(lines, { payload }: PayloadAction<OrderLine>) {
      const line = lines.find(({ dishId }) => dishId === payload.dishId);

      if (payload.quantity === 0) {
        return lines.filter(({ dishId }) => dishId !== payload.dishId);
      }
      if (line) {
        line.quantity = Math.min(payload.quantity, MAX_LINE_QUANTITY);
      } else if (lines.length < MAX_ORDER_LINES) {
        lines.push(payload);
      }

      return lines;
    },
    cartCleared: () => [],
  },
});

export const { quantitySet, cartCleared } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;

export const cartOf = (store: AppStore): CartLines => (store.getState() as CartState).cart;

import { configureStore } from "@reduxjs/toolkit";

import { api, readStored, sessionReducer, storedSessionSchema, writeStored } from "../lib";
import { cartReducer, storedCartSchema } from "../modules/cart";

import { applyTheme, storedThemeSchema, themeReducer } from "./theme";

const KEYS = { session: "chebrets.session", cart: "chebrets.cart", theme: "chebrets.theme" } as const;

export const store = configureStore({
  reducer: {
    session: sessionReducer,
    cart: cartReducer,
    theme: themeReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefault) => getDefault().concat(api.middleware),
  preloadedState: {
    session: readStored(KEYS.session, storedSessionSchema) ?? null,
    cart: readStored(KEYS.cart, storedCartSchema) ?? [],
    theme: readStored(KEYS.theme, storedThemeSchema) ?? null,
  },
});

export type RootState = ReturnType<typeof store.getState>;

let saved = store.getState();

applyTheme(saved.theme);

store.subscribe(() => {
  const next = store.getState();

  for (const name of ["session", "cart", "theme"] as const) {
    if (next[name] !== saved[name]) {
      writeStored(KEYS[name], next[name]);
    }
  }

  applyTheme(next.theme);
  saved = next;
});

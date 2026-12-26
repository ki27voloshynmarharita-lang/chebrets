import type { ThunkAction, ThunkDispatch, UnknownAction } from "@reduxjs/toolkit";
import { createContext, type RouterContextProvider } from "react-router";

import type { SessionState } from "./session";

export interface SharedState {
  session: SessionState;
}

export interface AppStore {
  getState: () => SharedState;
  dispatch: ThunkDispatch<SharedState, unknown, UnknownAction>;
}

export type RouteContext = Readonly<RouterContextProvider>;

export type ApiCall<Data> = ThunkAction<{ unwrap: () => Promise<Data> }, SharedState, unknown, UnknownAction>;

export const storeContext = createContext<AppStore>();

export const storeOf = (context: RouteContext) => context.get(storeContext);

export const sessionOf = (context: RouteContext) => storeOf(context).getState().session;

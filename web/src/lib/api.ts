import { type BaseQueryFn, createApi } from "@reduxjs/toolkit/query";

import { type HttpFailure, type HttpRequest, requestJson } from "./http";
import { sessionClosed, type SessionState } from "./session";

const UNAUTHORIZED = 401;

const sendRequest: BaseQueryFn<HttpRequest, unknown, HttpFailure> = async (request, { getState, dispatch }) => {
  const { session } = getState() as { session: SessionState };
  const result = await requestJson(request, session?.token);

  if (session && "error" in result && result.error.status === UNAUTHORIZED) {
    dispatch(sessionClosed());
  }

  return result;
};

export const api = createApi({
  baseQuery: sendRequest,
  tagTypes: ["Category", "Dish", "Table"],
  endpoints: () => ({}),
});

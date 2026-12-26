import { data, redirect } from "react-router";

import type { HttpFailure } from "./http";
import { signInPath } from "./navigation";
import { type ApiCall, type RouteContext, storeOf } from "./store-context";

interface LoaderArgs {
  context: RouteContext;
  request: Request;
}

const UNAUTHORIZED = 401;

export async function load<Data>({ context, request }: LoaderArgs, call: ApiCall<Data>): Promise<Data> {
  try {
    return await storeOf(context).dispatch(call).unwrap();
  } catch (error) {
    const failure = error as HttpFailure;

    if (failure.status === UNAUTHORIZED) {
      throw redirect(signInPath(request.url));
    }

    throw data(failure, { status: failure.status || 503 });
  }
}

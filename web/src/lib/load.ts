import { data, redirect } from "react-router";
import { z } from "zod";

import type { HttpFailure } from "./http";
import { signInPath } from "./navigation";
import { type ApiCall, type RouteContext, storeOf } from "./store-context";

interface LoaderArgs {
  context: RouteContext;
  request: Request;
}

const UNAUTHORIZED = 401;

const thrownFailureSchema = z.object({ data: z.object({ message: z.string() }) });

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

export function failureMessage(error: unknown): string {
  return thrownFailureSchema.safeParse(error).data?.data.message ?? "Не вдалося завантажити дані";
}

import { fieldMessages } from "@chebrets/contracts";
import { data, redirect } from "react-router";
import type { z } from "zod";

import type { HttpFailure } from "./http";
import { signInPath } from "./navigation";
import { type ApiCall, type RouteContext, sessionOf, storeOf } from "./store-context";

export interface FormProblem {
  message: string;
  fields: Record<string, string>;
}

interface Submission<Schema extends z.ZodType, Data> {
  request: Request;
  context: RouteContext;
  form: FormData;
  schema: Schema;
  send: (input: z.output<Schema>) => ApiCall<Data>;
}

const INVALID = 400;
const UNAUTHORIZED = 401;
const UNAVAILABLE = 503;

const rejected = (problem: FormProblem, status: number) => ({ saved: null, problem: data(problem, { status }) });

function toEntries(form: FormData): Record<string, FormDataEntryValue | FormDataEntryValue[]> {
  const names = [...new Set(form.keys())];

  return Object.fromEntries(names.map((name) => [name, name.endsWith("[]") ? form.getAll(name) : (form.get(name) ?? "")]));
}

export async function submitForm<Schema extends z.ZodType, Data>({ request, context, form, schema, send }: Submission<Schema, Data>) {
  const input = schema.safeParse(toEntries(form));

  if (!input.success) {
    return rejected({ message: "Перевірте виділені поля", fields: fieldMessages(input.error) }, INVALID);
  }

  const wasSignedIn = sessionOf(context) !== null;

  try {
    return { saved: await storeOf(context).dispatch(send(input.data)).unwrap(), problem: null };
  } catch (error) {
    const { status, message, fields } = error as HttpFailure;

    if (wasSignedIn && status === UNAUTHORIZED) {
      throw redirect(signInPath(request.url));
    }

    return rejected({ message, fields }, status || UNAVAILABLE);
  }
}

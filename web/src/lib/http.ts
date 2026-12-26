import { type FailureCode, failureSchema } from "@chebrets/contracts";

export interface HttpRequest {
  path: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  query?: Record<string, string | number | undefined>;
  body?: object;
}

export interface HttpFailure {
  status: number;
  code: FailureCode | "NETWORK";
  message: string;
  fields: Record<string, string>;
}

export type HttpResult = { data: unknown } | { error: HttpFailure };

const TIMEOUT_MS = 20_000;
const NO_RESPONSE = 0;
const NO_CONTENT = 204;
const API_URL = import.meta.env.VITE_API_URL;

function toUrl(path: string, query: HttpRequest["query"] = {}): string {
  const filled = Object.entries(query).filter(([, value]) => value !== undefined && value !== "");
  const search = new URLSearchParams(filled.map(([name, value]) => [name, String(value)])).toString();

  return `${API_URL}${path}${search && `?${search}`}`;
}

function toInit({ method = "GET", body }: HttpRequest, token: string | undefined): RequestInit {
  return {
    method,
    headers: {
      ...(body && { "Content-Type": "application/json" }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    ...(body && { body: JSON.stringify(body) }),
  };
}

async function readFailure(response: Response): Promise<HttpFailure> {
  const parsed = failureSchema.safeParse(await response.json().catch(() => null));

  if (!parsed.success) {
    return { status: response.status, code: "INTERNAL", message: "Сервер відповів помилкою. Спробуйте пізніше", fields: {} };
  }

  const { code, message, fields = {} } = parsed.data.error;

  return { status: response.status, code, message, fields };
}

export async function requestJson(request: HttpRequest, token: string | undefined): Promise<HttpResult> {
  try {
    const response = await fetch(toUrl(request.path, request.query), toInit(request, token));

    if (!response.ok) {
      return { error: await readFailure(response) };
    }

    return { data: response.status === NO_CONTENT ? null : await response.json() };
  } catch {
    return {
      error: { status: NO_RESPONSE, code: "NETWORK", message: "Немає звʼязку із сервером. Перевірте інтернет і повторіть", fields: {} },
    };
  }
}

import { data, type Params } from "react-router";

const HOME = "/";

export function signInPath(currentUrl: string): string {
  const { pathname, search } = new URL(currentUrl);

  return `/sign-in?${new URLSearchParams({ next: `${pathname}${search}` }).toString()}`;
}

export function safeNextPath(next: string | null, fallback = HOME): string {
  if (!next?.startsWith("/") || next.startsWith("//") || next.includes("\\")) {
    return fallback;
  }

  return next;
}

export function pageOf(url: string): number {
  const page = Number(new URL(url).searchParams.get("page"));

  return Number.isInteger(page) && page > 0 ? page : 1;
}

export function idOf(params: Params): string {
  if (!params.id) {
    throw data(null, { status: 404 });
  }

  return params.id;
}

const HOME = "/";

export function signInPath(currentUrl: string): string {
  const { pathname, search } = new URL(currentUrl);

  return `/sign-in?${new URLSearchParams({ next: `${pathname}${search}` }).toString()}`;
}

export function safeNextPath(next: string | null): string {
  if (!next?.startsWith("/") || next.startsWith("//") || next.includes("\\")) {
    return HOME;
  }

  return next;
}

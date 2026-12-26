import { useEffect, useRef, ViewTransition } from "react";
import { type Location, Outlet, ScrollRestoration, useLocation } from "react-router";

import { NavigationBar } from "./NavigationBar";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

const FIRST_ENTRY = "default";

const scrollKey = ({ key, pathname }: Location) => (key === FIRST_ENTRY ? pathname : key);

export function RootLayout() {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const seenPathRef = useRef(pathname);

  useEffect(() => {
    if (seenPathRef.current !== pathname) {
      seenPathRef.current = pathname;
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [pathname]);

  return (
    <>
      <a
        href="#content"
        className="sr-only z-50 rounded-full bg-leaf px-5 py-3 text-on-leaf focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Перейти до вмісту
      </a>
      <NavigationBar />
      <SiteHeader />
      <ViewTransition key={pathname} default="none" enter="page" exit="page">
        <main id="content" ref={mainRef} tabIndex={-1} className="mx-auto min-h-[70dvh] max-w-7xl px-4 py-8 outline-none sm:px-6 sm:py-12">
          <Outlet />
        </main>
      </ViewTransition>
      <SiteFooter />
      <ScrollRestoration getKey={scrollKey} />
    </>
  );
}

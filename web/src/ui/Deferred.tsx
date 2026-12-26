import { type ReactNode, Suspense } from "react";
import { Await } from "react-router";

import { LoadFailure } from "./LoadFailure";

interface DeferredProps<Data> {
  resolve: Promise<Data>;
  fallback: ReactNode;
  children: (data: Awaited<Data>) => ReactNode;
}

export function Deferred<Data>({ resolve, fallback, children }: DeferredProps<Data>) {
  return (
    <Suspense fallback={fallback}>
      <Await<Promise<Data>> resolve={resolve} errorElement={<LoadFailure />}>
        {children}
      </Await>
    </Suspense>
  );
}

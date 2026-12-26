import { useSearchParams } from "react-router";

import { ButtonLink } from "./ButtonLink";

export function Pager({ page, pageCount }: { page: number; pageCount: number }) {
  const [params] = useSearchParams();

  if (pageCount <= 1) {
    return null;
  }

  const pathTo = (target: number) => `?${new URLSearchParams({ ...Object.fromEntries(params), page: String(target) }).toString()}`;

  return (
    <nav aria-label="Сторінки списку" className="mt-6 flex flex-wrap items-center justify-center gap-4">
      {page > 1 && (
        <ButtonLink tone="quiet" to={pathTo(page - 1)}>
          Новіші
        </ButtonLink>
      )}
      <span>
        Сторінка {page} з {pageCount}
      </span>
      {page < pageCount && (
        <ButtonLink tone="quiet" to={pathTo(page + 1)}>
          Давніші
        </ButtonLink>
      )}
    </nav>
  );
}

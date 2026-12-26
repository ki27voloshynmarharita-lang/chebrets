import { CLOSES_AT, OPENS_AT } from "@chebrets/contracts";
import { Link } from "react-router";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line max-sm:pb-16">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-8 sm:px-6">
        <p>
          Щодня {OPENS_AT} - {CLOSES_AT}
        </p>
        <Link to="/about" className="inline-flex min-h-11 items-center font-semibold text-leaf underline-offset-4 hover:underline">
          Про заклад і контакти
        </Link>
      </div>
    </footer>
  );
}

import type { Role } from "@chebrets/contracts";
import { Link, NavLink } from "react-router";

import { useViewer } from "../modules/account";
import { useCartLines } from "../modules/cart";
import { Sprig } from "../ui";

import { ThemeToggle } from "./ThemeToggle";

const CABINET: Record<Role, { to: string; label: string }> = {
  guest: { to: "/account", label: "Кабінет" },
  staff: { to: "/staff", label: "Панель" },
};

const LINK_CLASS =
  "grid min-h-12 place-items-center rounded-full px-1 font-semibold whitespace-nowrap transition-colors hover:bg-tint max-sm:text-base sm:min-h-11 sm:px-4 aria-[current=page]:bg-leaf-tint aria-[current=page]:text-leaf-strong";

export function SiteHeader() {
  const role = useViewer()?.role;
  const portionCount = useCartLines().reduce((sum, { quantity }) => sum + quantity, 0);
  const cabinet = role ? CABINET[role] : { to: "/sign-in", label: "Увійти" };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6">
        <Link to="/" className="mr-auto flex items-center gap-2 font-display text-3xl font-semibold text-leaf">
          <Sprig className="h-10 text-bloom" />
          Чебрець
        </Link>
        <nav
          aria-label="Головна навігація"
          className="grid grid-cols-4 gap-1 max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:z-30 max-sm:border-t max-sm:border-line max-sm:bg-paper max-sm:p-1 max-sm:pb-[max(0.25rem,env(safe-area-inset-bottom))] sm:flex"
        >
          <NavLink to="/menu" className={LINK_CLASS}>
            Меню
          </NavLink>
          <NavLink to="/booking" className={LINK_CLASS}>
            Столики
          </NavLink>
          <NavLink to="/cart" className={LINK_CLASS}>
            {portionCount > 0 ? `Кошик (${portionCount})` : "Кошик"}
          </NavLink>
          <NavLink to={cabinet.to} className={LINK_CLASS}>
            {cabinet.label}
          </NavLink>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

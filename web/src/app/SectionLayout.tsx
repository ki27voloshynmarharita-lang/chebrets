import { Form, NavLink, Outlet } from "react-router";

import { Button } from "../ui";

interface SectionLayoutProps {
  label: string;
  links: readonly { to: string; label: string }[];
}

export function SectionLayout({ label, links }: SectionLayoutProps) {
  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <nav aria-label={label} className="flex flex-wrap gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className="grid min-h-11 place-items-center rounded-full px-4 font-semibold transition-colors hover:bg-tint aria-[current=page]:bg-bloom-tint aria-[current=page]:text-bloom"
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <Form action="/sign-out" method="post">
          <Button type="submit" tone="bare">
            Вийти
          </Button>
        </Form>
      </div>
      <Outlet />
    </>
  );
}

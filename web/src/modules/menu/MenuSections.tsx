import type { Category, Dish } from "@chebrets/contracts";
import type { ReactNode } from "react";

import { MenuEntry } from "./MenuEntry";

interface MenuSectionsProps {
  categories: Category[];
  dishes: Dish[];
  isGrouped: boolean;
  renderAction: (dish: Dish) => ReactNode;
}

interface Section {
  id: string;
  title: string;
  dishes: Dish[];
}

function toSections(categories: Category[], dishes: Dish[]): Section[] {
  const sections = categories.map(({ id, title }) => ({ id, title, dishes: dishes.filter(({ categoryId }) => categoryId === id) }));

  return sections.filter((section) => section.dishes.length > 0);
}

export function MenuSections({ categories, dishes, isGrouped, renderAction }: MenuSectionsProps) {
  const sections = isGrouped ? toSections(categories, dishes) : [{ id: "all", title: "Усі страви", dishes }];

  return (
    <div className="grid gap-12">
      {sections.map((section) => (
        <section key={section.id} aria-labelledby={`section-${section.id}`} className="grid gap-x-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <h2 id={`section-${section.id}`} className="border-b-2 border-leaf pb-2 text-4xl text-leaf lg:border-b-0 lg:pt-5">
            {section.title}
          </h2>
          <ul className="grid gap-x-10 md:grid-cols-2">
            {section.dishes.map((dish) => (
              <li key={dish.id} className="min-w-0">
                <MenuEntry dish={dish} action={renderAction(dish)} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

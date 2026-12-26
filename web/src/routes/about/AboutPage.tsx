import { BOOKING_HORIZON_DAYS, CLOSES_AT, DELIVERY_FEE, FREE_DELIVERY_FROM, OPENS_AT } from "@chebrets/contracts";

import { formatMoney } from "../../lib";
import { ButtonLink, PageHeading } from "../../ui";

const FACTS = [
  { term: "Години роботи", text: `Щодня з ${OPENS_AT} до ${CLOSES_AT}` },
  { term: "Адреса", text: "м. Вінниця, вул. Демонстраційна, 7" },
  { term: "Телефон", text: "+380 50 000 00 01" },
  { term: "Бронювання", text: `Щонайбільше на ${BOOKING_HORIZON_DAYS} днів наперед, візит триває від 1 до 3 годин` },
  { term: "Доставка", text: `${formatMoney(DELIVERY_FEE)}, від ${formatMoney(FREE_DELIVERY_FROM)} безкоштовно` },
  { term: "Оплата", text: "Карткою або готівкою під час отримання" },
];

export function AboutPage() {
  return (
    <>
      <PageHeading title="Про заклад" lead="«Чебрець» - вигаданий заклад української кухні, створений для навчального проєкту." />
      <dl className="grid gap-x-10 border-t border-line sm:grid-cols-[12rem_minmax(0,1fr)]">
        {FACTS.map(({ term, text }) => (
          <div key={term} className="grid border-b border-line py-4 sm:col-span-2 sm:grid-cols-subgrid">
            <dt className="font-display text-2xl font-semibold text-leaf">{term}</dt>
            <dd className="text-lg">{text}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8">
        <ButtonLink to="/booking">Забронювати столик</ButtonLink>
      </div>
    </>
  );
}

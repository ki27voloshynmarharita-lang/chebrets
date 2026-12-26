import { SectionLayout } from "./SectionLayout";

const LINKS = [
  { to: "/account/orders", label: "Замовлення" },
  { to: "/account/bookings", label: "Бронювання" },
];

export function AccountLayout() {
  return <SectionLayout label="Кабінет" links={LINKS} />;
}

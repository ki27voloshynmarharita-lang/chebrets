import { SectionLayout } from "./SectionLayout";

const LINKS = [
  { to: "/staff/orders", label: "Замовлення" },
  { to: "/staff/bookings", label: "Бронювання" },
  { to: "/staff/dishes", label: "Страви" },
  { to: "/staff/categories", label: "Розділи" },
  { to: "/staff/tables", label: "Столики" },
];

export function StaffLayout() {
  return <SectionLayout label="Панель персоналу" links={LINKS} />;
}

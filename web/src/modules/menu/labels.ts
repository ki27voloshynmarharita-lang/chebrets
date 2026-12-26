import type { Diet, DishSort } from "@chebrets/contracts";

export const DIET_LABELS: Record<Diet, string> = {
  vegetarian: "Вегетаріанське",
  vegan: "Веганське",
  spicy: "Гостре",
  "gluten-free": "Без глютену",
};

export const SORT_LABELS: Record<DishSort, string> = {
  menu: "Як у меню",
  "price-asc": "Спершу дешевші",
  "price-desc": "Спершу дорожчі",
  title: "За назвою",
};

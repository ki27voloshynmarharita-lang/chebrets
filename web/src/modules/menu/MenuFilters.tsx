import { type Category, DIETS, DISH_SORTS } from "@chebrets/contracts";
import { Form } from "react-router";

import { Button, SelectField, TextField } from "../../ui";

import { DIET_LABELS, SORT_LABELS } from "./labels";
import type { MenuFilter } from "./menu-filter";
import { useSubmitSoon } from "./use-submit-soon";

interface MenuFiltersProps {
  categories: Category[];
  filter: MenuFilter;
}

const anyDiet = { value: "", label: "Усі страви" };
const dietChoices = [anyDiet, ...DIETS.map((value) => ({ value, label: DIET_LABELS[value] }))];
const sortChoices = DISH_SORTS.map((value) => ({ value, label: SORT_LABELS[value] }));

export function MenuFilters({ categories, filter }: MenuFiltersProps) {
  const submitSoon = useSubmitSoon();
  const categoryChoices = [{ value: "", label: "Усі розділи" }, ...categories.map(({ id, title }) => ({ value: id, label: title }))];

  return (
    <Form
      role="search"
      onChange={({ currentTarget }) => {
        submitSoon(currentTarget);
      }}
      className="mb-10 grid grid-cols-2 items-end gap-4 lg:grid-cols-[2fr_1fr_1fr_1fr_auto]"
    >
      <div className="max-lg:col-span-2">
        <TextField
          label="Пошук"
          name="search"
          type="search"
          maxLength={60}
          placeholder="Борщ, гриби, чебрець"
          defaultValue={filter.search}
        />
      </div>
      <SelectField label="Розділ" name="category" choices={categoryChoices} defaultValue={filter.category} />
      <SelectField label="Особливості" name="diet" choices={dietChoices} defaultValue={filter.diet} />
      <SelectField label="Порядок" name="sort" choices={sortChoices} defaultValue={filter.sort} />
      <Button type="submit" tone="quiet">
        Знайти
      </Button>
    </Form>
  );
}

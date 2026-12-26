import { type Category, DIETS, type Dish } from "@chebrets/contracts";

import { CheckField, SelectField, TextArea, TextField } from "../../ui";

import { DIET_LABELS } from "./labels";
import { toDishValues } from "./menu-forms";

interface DishFieldsProps {
  categories: Category[];
  dish?: Dish | undefined;
}

export function DishFields({ categories, dish }: DishFieldsProps) {
  const values = toDishValues(dish);

  return (
    <div className="grid items-start gap-5 sm:grid-cols-2">
      <TextField label="Назва" name="title" required maxLength={80} defaultValue={values.title} />
      <SelectField
        label="Розділ меню"
        name="categoryId"
        choices={categories.map(({ id, title }) => ({ value: id, label: title }))}
        defaultValue={values.categoryId}
      />
      <TextField label="Ціна, грн" name="price" required inputMode="decimal" defaultValue={values.price} />
      <TextField label="Вага, г" name="weightGrams" required inputMode="numeric" defaultValue={values.weightGrams} />
      <div className="sm:col-span-2">
        <TextArea label="Опис" name="description" maxLength={500} defaultValue={values.description} />
      </div>
      <div className="sm:col-span-2">
        <TextField
          label="Посилання на фото"
          name="photoUrl"
          type="url"
          hint="Необовʼязково. Адреса зображення з https://"
          defaultValue={values.photoUrl}
        />
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="font-semibold">Особливості</legend>
        <div className="flex flex-wrap gap-x-6">
          {DIETS.map((diet) => (
            <CheckField key={diet} label={DIET_LABELS[diet]} name="diets[]" value={diet} defaultChecked={values.diets.includes(diet)} />
          ))}
        </div>
      </fieldset>
      <CheckField label="Є в наявності" name="isAvailable" defaultChecked={values.isAvailable} />
    </div>
  );
}

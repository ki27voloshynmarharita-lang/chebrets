import { Form, useActionData, useLoaderData } from "react-router";

import { useBusy } from "../../lib";
import { DishFields } from "../../modules/menu";
import { ButtonLink, EmptyNote, FormShell, PageHeading, SubmitButton } from "../../ui";

import type { action } from "./action";
import type { loader } from "./loader";

export function StaffDishPage() {
  const { categories, dish } = useLoaderData<typeof loader>();
  const problem = useActionData<typeof action>();
  const isBusy = useBusy("POST");

  if (categories.length === 0) {
    return (
      <EmptyNote title="Спершу додайте розділ меню">
        <ButtonLink to="/staff/categories">До розділів</ButtonLink>
      </EmptyNote>
    );
  }

  return (
    <div className="max-w-3xl">
      <PageHeading title={dish ? "Зміна страви" : "Нова страва"} />
      <Form method="post" noValidate>
        <FormShell problem={problem} isBusy={isBusy}>
          <DishFields categories={categories} dish={dish} />
          <div className="mt-8 flex flex-wrap gap-3">
            <SubmitButton>Зберегти страву</SubmitButton>
            <ButtonLink to="/staff/dishes" tone="quiet">
              Не зберігати
            </ButtonLink>
          </div>
        </FormShell>
      </Form>
    </div>
  );
}

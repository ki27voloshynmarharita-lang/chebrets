import type { Category } from "@chebrets/contracts";
import { useFetcher } from "react-router";

import type { FormProblem } from "../../lib";
import { ConfirmAction, FormShell, SubmitButton, TextField } from "../../ui";

interface CategoryFormProps {
  category?: Category;
  nextPosition?: number;
}

export function CategoryForm({ category, nextPosition }: CategoryFormProps) {
  const fetcher = useFetcher<FormProblem | null>();

  return (
    <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
      <fetcher.Form method="post" noValidate className="min-w-0">
        <FormShell problem={fetcher.data} isBusy={fetcher.state !== "idle"}>
          {category && <input type="hidden" name="id" value={category.id} />}
          <div className="grid grid-cols-[minmax(0,1fr)_6rem] items-start gap-3 sm:grid-cols-[minmax(0,1fr)_6rem_auto]">
            <TextField label="Назва" name="title" required maxLength={40} defaultValue={category?.title} />
            <TextField label="Порядок" name="position" required inputMode="numeric" defaultValue={category?.position ?? nextPosition} />
            <div className="max-sm:col-span-2 sm:mt-[1.85rem]">
              <SubmitButton tone={category ? "quiet" : "leaf"}>{category ? "Зберегти" : "Додати"}</SubmitButton>
            </div>
          </div>
        </FormShell>
      </fetcher.Form>
      {category && (
        <ConfirmAction
          trigger="Видалити"
          question={`Видалити розділ «${category.title}»?`}
          details="Видалити можна лише розділ без страв."
          values={{ intent: "remove", id: category.id }}
        />
      )}
    </div>
  );
}

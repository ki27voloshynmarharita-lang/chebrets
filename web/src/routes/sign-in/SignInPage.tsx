import { Form, useActionData, useLocation } from "react-router";

import { useBusy } from "../../lib";
import { ButtonLink, FormShell, PageHeading, SubmitButton, TextField } from "../../ui";

import type { action } from "./action";

export function SignInPage() {
  const problem = useActionData<typeof action>();
  const isBusy = useBusy("POST");
  const { search } = useLocation();

  return (
    <div className="mx-auto max-w-md">
      <PageHeading title="Вхід" />
      <Form method="post" noValidate>
        <FormShell problem={problem} isBusy={isBusy}>
          <div className="grid gap-5">
            <TextField label="Пошта" name="email" type="email" required autoComplete="email" />
            <TextField label="Пароль" name="password" type="password" required autoComplete="current-password" />
            <SubmitButton busyLabel="Входжу...">Увійти</SubmitButton>
          </div>
        </FormShell>
      </Form>
      <p className="mt-6">
        Ще не маєте облікового запису?{" "}
        <ButtonLink to={`/register${search}`} tone="bare" size="small">
          Зареєструватися
        </ButtonLink>
      </p>
    </div>
  );
}

import { Form, useActionData, useLocation } from "react-router";

import { useBusy } from "../../lib";
import { ButtonLink, FormShell, PageHeading, SubmitButton, TextField } from "../../ui";

import type { action } from "./action";

export function RegisterPage() {
  const problem = useActionData<typeof action>();
  const isBusy = useBusy("POST");
  const { search } = useLocation();

  return (
    <div className="mx-auto max-w-md">
      <PageHeading title="Реєстрація" lead="Ваші бронювання й замовлення будуть в одному місці." />
      <Form method="post" noValidate>
        <FormShell problem={problem} isBusy={isBusy}>
          <div className="grid gap-5">
            <TextField label="Імʼя" name="name" required autoComplete="name" />
            <TextField label="Телефон" name="phone" type="tel" required autoComplete="tel" placeholder="+380501234567" />
            <TextField label="Пошта" name="email" type="email" required autoComplete="email" />
            <TextField
              label="Пароль"
              name="password"
              type="password"
              required
              autoComplete="new-password"
              hint="Щонайменше 8 символів"
            />
            <SubmitButton busyLabel="Реєструю...">Зареєструватися</SubmitButton>
          </div>
        </FormShell>
      </Form>
      <p className="mt-6">
        Вже маєте обліковий запис?{" "}
        <ButtonLink to={`/sign-in${search}`} tone="bare" size="small">
          Увійти
        </ButtonLink>
      </p>
    </div>
  );
}

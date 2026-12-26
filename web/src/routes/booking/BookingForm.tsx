import type { TableOffer, Visit } from "@chebrets/contracts";
import { Form, useActionData, useLocation } from "react-router";

import { useBusy } from "../../lib";
import { useViewer } from "../../modules/account";
import { TablePicker, VisitInputs } from "../../modules/booking";
import { ButtonLink, FormShell, SubmitButton, TextArea, TextField } from "../../ui";

import type { action } from "./action";

export function BookingForm({ visit, offers }: { visit: Visit; offers: TableOffer[] }) {
  const problem = useActionData<typeof action>();
  const isBusy = useBusy("POST");
  const viewer = useViewer();
  const { pathname, search } = useLocation();
  const hasFree = offers.some(({ isFree }) => isFree);

  return (
    <Form method="post" noValidate className="mt-10">
      <FormShell problem={problem} isBusy={isBusy}>
        <VisitInputs visit={visit} />
        <TablePicker offers={offers} />
        {hasFree && !viewer && (
          <div className="mt-8 grid justify-items-start gap-3">
            <p className="text-lg">Щоб забронювати столик, увійдіть. Обраний час збережеться.</p>
            <ButtonLink to={`/sign-in?${new URLSearchParams({ next: `${pathname}${search}` }).toString()}`}>Увійти</ButtonLink>
          </div>
        )}
        {hasFree && viewer && (
          <div className="mt-8 grid max-w-3xl gap-5">
            <div className="grid items-start gap-5 sm:grid-cols-2">
              <TextField label="Імʼя" name="contactName" required autoComplete="name" defaultValue={viewer.name} />
              <TextField label="Телефон" name="contactPhone" type="tel" required autoComplete="tel" defaultValue={viewer.phone} />
            </div>
            <TextArea label="Побажання" name="note" maxLength={300} hint="Наприклад, дитячий стілець або місце біля вікна" />
            <div>
              <SubmitButton busyLabel="Бронюю...">Забронювати</SubmitButton>
            </div>
          </div>
        )}
      </FormShell>
    </Form>
  );
}

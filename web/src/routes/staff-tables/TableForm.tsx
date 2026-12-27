import { type Table, ZONES } from "@chebrets/contracts";
import { useFetcher } from "react-router";

import type { FormProblem } from "../../lib";
import { SPOT_CHOICES, ZONE_LABELS } from "../../modules/booking";
import { CheckField, ConfirmAction, FormShell, SelectField, SubmitButton, TextField } from "../../ui";

const zoneChoices = ZONES.map((value) => ({ value, label: ZONE_LABELS[value] }));

const spotChoices = [{ value: "", label: "Автоматично" }, ...SPOT_CHOICES];

const NEW_TABLE = { label: "", seats: "", zone: "hall", isActive: true, spot: "" };

export function TableForm({ table }: { table?: Table }) {
  const values = table ?? NEW_TABLE;
  const fetcher = useFetcher<FormProblem | null>();

  return (
    <div className="grid h-full content-between gap-3">
      <fetcher.Form method="post" noValidate>
        <FormShell problem={fetcher.data} isBusy={fetcher.state !== "idle"}>
          {table && <input type="hidden" name="id" value={table.id} />}
          <div className="grid grid-cols-2 items-start gap-3">
            <div className="col-span-2">
              <TextField label="Назва" name="label" required maxLength={20} defaultValue={values.label} />
            </div>
            <TextField label="Місць" name="seats" required inputMode="numeric" defaultValue={values.seats} />
            <SelectField label="Зона" name="zone" choices={zoneChoices} defaultValue={values.zone} />
            <div className="col-span-2">
              <SelectField label="Місце на плані" name="spot" choices={spotChoices} defaultValue={values.spot ?? ""} />
            </div>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <CheckField label="Можна бронювати" name="isActive" defaultChecked={values.isActive} />
            <SubmitButton size="small" tone={table ? "quiet" : "leaf"}>
              {table ? "Зберегти" : "Додати"}
            </SubmitButton>
          </div>
        </FormShell>
      </fetcher.Form>
      {table && (
        <div>
          <ConfirmAction
            trigger="Видалити"
            question={`Видалити «${table.label}»?`}
            details="Столик, який уже бронювали, видалити не можна - його можна лише закрити."
            values={{ intent: "remove", id: table.id }}
          />
        </div>
      )}
    </div>
  );
}

import { addDays, BOOKING_HORIZON_DAYS, restaurantClock, VISIT_DURATIONS, VISIT_START_TIMES } from "@chebrets/contracts";
import { useState } from "react";
import { Form } from "react-router";

import { formatDuration, type FormProblem } from "../../lib";
import { FormShell, SelectField, SubmitButton, TextField } from "../../ui";

import type { VisitValues } from "./visit-search";

interface VisitFormProps {
  action?: string;
  values: VisitValues;
  problem: FormProblem | null;
  isBusy: boolean;
}

const startChoices = VISIT_START_TIMES.map((time) => ({ value: time, label: time }));
const durationChoices = VISIT_DURATIONS.map((minutes) => ({ value: String(minutes), label: formatDuration(minutes) }));

export function VisitForm({ action = ".", values, problem, isBusy }: VisitFormProps) {
  const [today] = useState(() => restaurantClock(new Date()).date);

  return (
    <Form action={action} noValidate>
      <FormShell problem={problem} isBusy={isBusy}>
        <div className="grid grid-cols-2 items-start gap-4 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
          <TextField
            label="Дата"
            name="date"
            type="date"
            required
            min={today}
            max={addDays(today, BOOKING_HORIZON_DAYS)}
            defaultValue={values.date}
          />
          <SelectField label="Початок" name="startTime" choices={startChoices} defaultValue={values.startTime} />
          <SelectField label="Тривалість" name="durationMinutes" choices={durationChoices} defaultValue={values.durationMinutes} />
          <TextField label="Гостей" name="guests" type="number" required min={1} max={20} defaultValue={values.guests} />
          <div className="col-span-2 grid lg:col-span-1 lg:mt-[1.85rem]">
            <SubmitButton busyLabel="Шукаю...">Знайти столик</SubmitButton>
          </div>
        </div>
      </FormShell>
    </Form>
  );
}

import { addDays } from "@chebrets/contracts";
import { Form } from "react-router";

import { Button, ButtonLink, TextField } from "../../ui";

export function DayPicker({ date }: { date: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end gap-3">
      <Form key={date} className="flex items-end gap-3">
        <TextField label="Дата" name="date" type="date" required defaultValue={date} />
        <Button type="submit" tone="quiet">
          Показати
        </Button>
      </Form>
      <ButtonLink tone="quiet" to={`?date=${addDays(date, -1)}`}>
        Попередній день
      </ButtonLink>
      <ButtonLink tone="quiet" to={`?date=${addDays(date, 1)}`}>
        Наступний день
      </ButtonLink>
    </div>
  );
}

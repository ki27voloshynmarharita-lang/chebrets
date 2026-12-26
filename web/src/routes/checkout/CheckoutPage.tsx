import { type Fulfilment, FULFILMENTS, type OrderedDish, quoteOrder } from "@chebrets/contracts";
import { useState } from "react";
import { Form, useActionData, useLoaderData } from "react-router";

import { formatMoney, useBusy } from "../../lib";
import { useViewer } from "../../modules/account";
import { FULFILMENT_LABELS, OrderBill } from "../../modules/order";
import { ChoiceGroup, FormShell, PageHeading, SubmitButton, TextArea, TextField } from "../../ui";

import type { action } from "./action";
import type { loader } from "./loader";

const fulfilmentChoices = FULFILMENTS.map((value) => ({ value, label: FULFILMENT_LABELS[value] }));

const toOrderLines = (lines: OrderedDish[]) => JSON.stringify(lines.map(({ dishId, quantity }) => ({ dishId, quantity })));

export function CheckoutPage() {
  const { lines, requestId } = useLoaderData<typeof loader>();
  const problem = useActionData<typeof action>();
  const isBusy = useBusy("POST");
  const viewer = useViewer();
  const [fulfilment, setFulfilment] = useState<Fulfilment>("pickup");
  const quote = quoteOrder(lines, fulfilment);

  return (
    <>
      <PageHeading title="Оформлення" lead="Оплата під час отримання: карткою або готівкою." />
      <Form method="post" noValidate>
        <FormShell problem={problem} isBusy={isBusy}>
          <input type="hidden" name="requestId" value={requestId} />
          <input type="hidden" name="lines" value={toOrderLines(lines)} />
          <input type="hidden" name="expectedTotal" value={quote.total} />
          <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
            <div className="grid content-start gap-5">
              <ChoiceGroup
                name="fulfilment"
                legend="Як отримаєте"
                choices={fulfilmentChoices}
                value={fulfilment}
                onChange={({ target }) => {
                  setFulfilment(target.value === "delivery" ? "delivery" : "pickup");
                }}
              />
              {fulfilment === "delivery" && (
                <TextField label="Адреса доставки" name="address" required autoComplete="street-address" maxLength={200} />
              )}
              <div className="grid items-start gap-5 sm:grid-cols-2">
                <TextField label="Імʼя" name="contactName" required autoComplete="name" defaultValue={viewer?.name} />
                <TextField label="Телефон" name="contactPhone" type="tel" required autoComplete="tel" defaultValue={viewer?.phone} />
              </div>
              <TextArea label="Коментар до замовлення" name="comment" maxLength={300} />
            </div>
            <aside aria-label="Рахунок" className="grid content-start gap-6 self-start rounded-3xl bg-tint p-6">
              <OrderBill lines={lines} quote={quote} fulfilment={fulfilment} />
              <SubmitButton busyLabel="Надсилаю...">Замовити за {formatMoney(quote.total)}</SubmitButton>
            </aside>
          </div>
        </FormShell>
      </Form>
    </>
  );
}

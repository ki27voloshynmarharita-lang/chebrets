import { FULFILMENTS, orderInputSchema, orderStatusSchema } from "@chebrets/contracts";
import { z } from "zod";

import { wholeNumberField } from "../../lib";

export const orderMoveSchema = orderStatusSchema.extend({ id: z.string() });

export const checkoutFormSchema = z
  .object({
    requestId: z.string(),
    lines: z.string().transform((value): unknown => JSON.parse(value)),
    fulfilment: z.enum(FULFILMENTS),
    address: z.string().default(""),
    contactName: z.string(),
    contactPhone: z.string(),
    comment: z.string(),
    expectedTotal: wholeNumberField,
  })
  .transform((value): unknown => value)
  .pipe(orderInputSchema);

import { fieldMessages } from "@chebrets/contracts";
import type { FastifySchemaCompiler, FastifyTypeProvider } from "fastify";
import type { z } from "zod";

import { Failure } from "./failure.js";

export interface ZodProvider extends FastifyTypeProvider {
  validator: this["schema"] extends z.ZodType ? z.output<this["schema"]> : unknown;
}

export const compileZodValidator: FastifySchemaCompiler<z.ZodType> =
  ({ schema }) =>
  (input) => {
    const result = schema.safeParse(input);

    if (result.success) {
      return { value: result.data };
    }

    return { error: new Failure("VALIDATION", "Перевірте введені дані", fieldMessages(result.error)) };
  };

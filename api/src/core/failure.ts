import type { FailureBody, FailureCode } from "@chebrets/contracts";

const STATUS_BY_CODE: Record<FailureCode, number> = {
  VALIDATION: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  PRICE_CHANGED: 409,
  RATE_LIMITED: 429,
  INTERNAL: 500,
};

export class Failure extends Error {
  readonly failureCode: FailureCode;
  readonly fields: Record<string, string> | undefined;
  readonly statusCode: number;

  constructor(code: FailureCode, message: string, fields?: Record<string, string>) {
    super(message);
    this.failureCode = code;
    this.fields = fields;
    this.statusCode = STATUS_BY_CODE[code];
  }

  toBody(): FailureBody {
    return {
      error: { code: this.failureCode, message: this.message, ...(this.fields && { fields: this.fields }) },
    };
  }
}

export function invalidField(field: string, message: string): Failure {
  return new Failure("VALIDATION", message, { [field]: message });
}

export function requireFound<Item>(item: Item | null, message: string): Item {
  if (item === null) {
    throw new Failure("NOT_FOUND", message);
  }

  return item;
}

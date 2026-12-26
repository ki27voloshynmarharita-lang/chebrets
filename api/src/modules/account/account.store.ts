import type { Account } from "@chebrets/contracts";
import type { Types } from "mongoose";

import { uniqueOr } from "../../core/database.js";
import { invalidField } from "../../core/failure.js";

import { type AccountFields, accountModel } from "./account.model.js";

export interface StoredAccount {
  account: Account;
  passwordHash: string;
}

export interface AccountStore {
  findByEmail(email: string): Promise<StoredAccount | null>;
  create(fields: AccountFields): Promise<Account>;
}

function toAccount(stored: AccountFields & { _id: Types.ObjectId }): Account {
  const { name, email, phone, role } = stored;

  return { id: stored._id.toString(), name, email, phone, role };
}

export const accountStore: AccountStore = {
  async findByEmail(email) {
    const found = await accountModel.findOne({ email }).lean();

    return found && { account: toAccount(found), passwordHash: found.passwordHash };
  },

  async create(fields) {
    const emailTaken = invalidField("email", "Обліковий запис із цією поштою вже є");

    return toAccount(await uniqueOr(emailTaken, accountModel.create(fields)));
  },
};

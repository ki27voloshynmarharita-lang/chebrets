import { ROLES, type Role } from "@chebrets/contracts";
import { Schema } from "mongoose";

import { defineModel } from "../../core/database.js";

export interface AccountFields {
  name: string;
  email: string;
  phone: string;
  role: Role;
  passwordHash: string;
}

const accountSchema = new Schema<AccountFields>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  role: { type: String, required: true, enum: ROLES },
  passwordHash: { type: String, required: true },
});

export const accountModel = defineModel("Account", accountSchema, {
  email: { bsonType: "string" },
  role: { enum: ROLES },
  passwordHash: { bsonType: "string" },
});

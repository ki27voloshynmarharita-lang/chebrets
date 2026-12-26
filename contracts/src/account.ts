import { z } from "zod";

import { personNameSchema, phoneSchema } from "./fields.js";

export const ROLES = ["guest", "staff"] as const;

export type Role = (typeof ROLES)[number];

const PASSWORD_MAX_BYTES = 72;

const emailSchema = z.string("Вкажіть пошту").trim().toLowerCase().pipe(z.email("Некоректна адреса пошти"));

const newPasswordSchema = z
  .string("Вкажіть пароль")
  .min(8, "Пароль має містити щонайменше 8 символів")
  .refine((value) => new TextEncoder().encode(value).length <= PASSWORD_MAX_BYTES, "Пароль задовгий");

export const registrationSchema = z.object({
  name: personNameSchema,
  email: emailSchema,
  phone: phoneSchema,
  password: newPasswordSchema,
});

export const credentialsSchema = z.object({
  email: emailSchema,
  password: z.string("Вкажіть пароль").min(1, "Вкажіть пароль"),
});

export const accountSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  phone: z.string(),
  role: z.enum(ROLES),
});

export const sessionSchema = z.object({
  token: z.string(),
  account: accountSchema,
});

export type Registration = z.infer<typeof registrationSchema>;
export type Credentials = z.infer<typeof credentialsSchema>;
export type Account = z.infer<typeof accountSchema>;
export type Session = z.infer<typeof sessionSchema>;

export type Viewer = Pick<Account, "id" | "role">;

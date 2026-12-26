import { z } from "zod";

const originSchema = z.url().refine((value) => new URL(value).origin === value, "Потрібна адреса без шляху, наприклад https://example.com");

const configSchema = z.object({
  MONGODB_URL: z.string().regex(/^mongodb(\+srv)?:\/\//, "Потрібен рядок підключення mongodb:// або mongodb+srv://"),
  JWT_SECRET: z.string().min(32, "Секрет має містити щонайменше 32 символи"),
  WEB_ORIGINS: z
    .string()
    .transform((value) => value.split(",").map((origin) => origin.trim()))
    .pipe(z.array(originSchema)),
  PORT: z.coerce.number().int().min(1).max(65_535).default(4000),
});

export interface Config {
  databaseUrl: string;
  jwtSecret: string;
  webOrigins: string[];
  port: number;
}

export function readConfig(): Config {
  const result = configSchema.safeParse(process.env);

  if (!result.success) {
    throw new Error(`Некоректні змінні оточення:\n${z.prettifyError(result.error)}`);
  }

  const { MONGODB_URL, JWT_SECRET, WEB_ORIGINS, PORT } = result.data;

  return { databaseUrl: MONGODB_URL, jwtSecret: JWT_SECRET, webOrigins: WEB_ORIGINS, port: PORT };
}

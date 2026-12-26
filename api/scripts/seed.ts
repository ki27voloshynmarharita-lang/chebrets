import { z } from "zod";

import { readConfig } from "../src/core/config.js";
import { connectDatabase, disconnectDatabase } from "../src/core/database.js";
import { hashPassword } from "../src/core/password.js";
import { accountStore } from "../src/modules/account/index.js";
import { tableStore } from "../src/modules/booking/index.js";
import { categoryStore, dishStore } from "../src/modules/menu/index.js";

import { ACCOUNTS, MENU, TABLES } from "./demo-data.js";

const { SEED_PASSWORD } = z
  .object({ SEED_PASSWORD: z.string("Вкажіть SEED_PASSWORD").min(8, "SEED_PASSWORD має містити щонайменше 8 символів") })
  .parse(process.env);

async function seedAccounts(): Promise<void> {
  const passwordHash = await hashPassword(SEED_PASSWORD);

  for (const account of ACCOUNTS) {
    if (!(await accountStore.findByEmail(account.email))) {
      await accountStore.create({ ...account, passwordHash });
      console.log(`Створено обліковий запис ${account.email}`);
    }
  }
}

async function seedMenu(): Promise<void> {
  if ((await categoryStore.list()).length > 0) {
    console.log("Меню вже заповнене, пропускаю");

    return;
  }

  for (const [index, { title, dishes }] of MENU.entries()) {
    const category = await categoryStore.create({ title, position: index + 1 });

    for (const dish of dishes) {
      await dishStore.create({ isAvailable: true, photoUrl: null, ...dish, categoryId: category.id });
    }
  }
  console.log("Меню заповнено");
}

async function seedTables(): Promise<void> {
  if ((await tableStore.list()).length > 0) {
    console.log("Столики вже є, пропускаю");

    return;
  }

  for (const table of TABLES) {
    await tableStore.create({ ...table, isActive: true });
  }
  console.log("Столики додано");
}

await connectDatabase(readConfig().databaseUrl);

try {
  await seedAccounts();
  await seedMenu();
  await seedTables();
} finally {
  await disconnectDatabase();
}

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { include: ["{contracts,api}/tests/**/*.test.ts"] },
});

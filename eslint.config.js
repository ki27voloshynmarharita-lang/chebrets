import { defineConfig, globalIgnores } from "eslint/config";

import { apiConfig } from "./lint/api.js";
import { commonConfig } from "./lint/common.js";
import { webConfig } from "./lint/web.js";

export default defineConfig(globalIgnores(["**/dist/**", "**/coverage/**"]), commonConfig, apiConfig, webConfig, {
  files: ["contracts/**/*.ts"],
  rules: {
    "check-file/filename-naming-convention": ["error", { "contracts/**/*.ts": "KEBAB_CASE" }, { ignoreMiddleExtensions: true }],
  },
});

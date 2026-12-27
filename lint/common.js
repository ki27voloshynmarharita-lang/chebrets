import path from "node:path";

import js from "@eslint/js";
import comments from "@eslint-community/eslint-plugin-eslint-comments/configs";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import boundaries from "eslint-plugin-boundaries";
import checkFile from "eslint-plugin-check-file";
import { importX } from "eslint-plugin-import-x";
import sonarjs from "eslint-plugin-sonarjs";
import tseslint from "typescript-eslint";

import { sizeRules } from "./limits.js";
import { namingRules } from "./naming.js";

const typeRules = {
  "@typescript-eslint/no-explicit-any": "error",
  "@typescript-eslint/consistent-type-imports": "error",
  "@typescript-eslint/switch-exhaustiveness-check": "error",
  "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
};

const importRules = {
  "import-x/no-cycle": "error",
  "import-x/no-duplicates": "error",
  "import-x/no-default-export": "error",
  "import-x/first": "error",
  "import-x/newline-after-import": "error",
  "import-x/order": [
    "error",
    {
      groups: ["builtin", "external", "parent", "sibling", "index"],
      "newlines-between": "always",
      alphabetize: { order: "asc", caseInsensitive: true },
    },
  ],
};

const styleRules = {
  "@eslint-community/eslint-comments/require-description": "error",
  "@eslint-community/eslint-comments/no-unlimited-disable": "error",
  "check-file/folder-naming-convention": ["error", { "**/": "KEBAB_CASE" }],
  "sonarjs/no-identical-functions": "error",
  "sonarjs/no-duplicated-branches": "error",
  "no-console": "error",
  "no-param-reassign": "error",
  "no-nested-ternary": "error",
  "no-else-return": ["error", { allowElseIf: false }],
  "object-shorthand": "error",
  "prefer-template": "error",
  curly: "error",
  eqeqeq: "error",
};

const typescriptFiles = {
  files: ["**/*.{ts,tsx}"],
  extends: [js.configs.recommended, tseslint.configs.strictTypeChecked, tseslint.configs.stylisticTypeChecked, comments.recommended],
  plugins: { "import-x": importX, "check-file": checkFile, sonarjs, boundaries },
  languageOptions: {
    parserOptions: { projectService: true, tsconfigRootDir: `${import.meta.dirname}/..` },
  },
  linterOptions: { reportUnusedDisableDirectives: "error" },
  settings: {
    "import-x/resolver-next": [createTypeScriptImportResolver()],
    "import/resolver": { typescript: true },
    "boundaries/root-path": path.resolve(import.meta.dirname, ".."),
  },
  rules: { ...sizeRules, ...typeRules, ...importRules, ...styleRules, ...namingRules() },
};

const testFiles = {
  files: ["**/*.test.ts"],
  rules: { "max-lines-per-function": "off" },
};

const toolConfigs = {
  files: ["**/*.config.ts"],
  rules: { "import-x/no-default-export": "off" },
};

export const commonConfig = [typescriptFiles, testFiles, toolConfigs];

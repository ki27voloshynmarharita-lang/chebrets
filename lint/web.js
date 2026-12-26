import react from "@eslint-react/eslint-plugin";
import jsxA11y from "eslint-plugin-jsx-a11y-x";
import reactHooks from "eslint-plugin-react-hooks";
import { reactRefresh } from "eslint-plugin-react-refresh";
import globals from "globals";

import { boundaryRules } from "./boundaries.js";
import { COMPONENT_LINES, functionLength } from "./limits.js";
import { namingRules } from "./naming.js";

const PUBLIC_FILE = "index.ts";

const elements = [
  { type: "app", pattern: "web/src/app" },
  { type: "route", pattern: "web/src/routes/*", capture: ["name"] },
  { type: "module", pattern: "web/src/modules/*", capture: ["name"] },
  { type: "ui", pattern: "web/src/ui" },
  { type: "lib", pattern: "web/src/lib" },
  { type: "entry", pattern: "web/src" },
];

const publicImports = {
  entry: ["app"],
  app: ["route", "module", "ui", "lib"],
  route: ["module", "ui", "lib"],
  module: ["ui", "lib"],
  ui: ["lib"],
};

const publicPolicies = Object.entries(publicImports).map(([layer, targets]) => ({
  from: { element: { types: [layer] } },
  allow: { to: { element: { types: targets, fileInternalPath: PUBLIC_FILE } } },
}));

const packages = {
  "@reduxjs/toolkit": ["app", "module", "lib"],
  "@reduxjs/toolkit/*": ["app", "module", "lib"],
  "react-redux": ["app", "module"],
  "react-dom": ["entry"],
  "react-dom/*": ["entry"],
  "react-router/dom": ["entry", "app"],
  zod: ["app", "module", "lib"],
};

const routerThrowables = [
  { from: "lib", name: "Response" },
  { from: "package", package: "react-router", name: "DataWithResponseInit" },
];

const DOM_LOOKUPS = ["getElementById", "querySelector", "querySelectorAll", "getElementsByClassName"];

const componentRules = {
  ...functionLength(COMPONENT_LINES),
  "react-refresh/only-export-components": "error",
  "no-restricted-properties": [
    "error",
    ...DOM_LOOKUPS.map((property) => ({
      object: "document",
      property,
      message: "Інтерфейс змінюють через стан React, а до вузла звертаються через ref.",
    })),
  ],
};

export const webConfig = [
  {
    files: ["web/src/**/*.{ts,tsx}"],
    extends: [react.configs["strict-type-checked"], reactHooks.configs.flat["recommended-latest"], jsxA11y.configs.strict],
    plugins: { "react-refresh": reactRefresh.plugin },
    languageOptions: { globals: globals.browser },
    settings: { "boundaries/elements": elements, "boundaries/include": ["web/src/**/*.{ts,tsx}"] },
    rules: {
      ...boundaryRules({ packages, extra: publicPolicies }),
      ...namingRules({ withComponents: true }),
      "jsx-a11y-x/aria-role": ["error", { ignoreNonDOM: true }],
      "@typescript-eslint/only-throw-error": ["error", { allow: routerThrowables }],
      "check-file/filename-naming-convention": [
        "error",
        { "**/*.tsx": "PASCAL_CASE", "**/*.ts": "KEBAB_CASE" },
        { ignoreMiddleExtensions: true },
      ],
    },
  },
  {
    files: ["web/src/**/*.tsx"],
    rules: componentRules,
  },
  {
    files: ["web/src/lib/store-context.ts"],
    rules: { "@eslint-react/naming-convention-context-name": "off" },
  },
  {
    files: ["web/src/main.tsx"],
    rules: { "check-file/filename-naming-convention": "off", "no-restricted-properties": "off" },
  },
];

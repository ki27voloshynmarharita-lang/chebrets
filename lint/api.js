import globals from "globals";

import { boundaryRules } from "./boundaries.js";

const moduleFile = (category) => ({
  category,
  pattern: `api/src/modules/*/*.${category}.ts`,
  capture: ["domain"],
});

const files = [
  ...["route", "handler", "service", "store", "model"].map(moduleFile),
  { category: "module", pattern: "api/src/modules/*/index.ts", capture: ["domain"] },
  { category: "core", pattern: "api/src/core/*.ts" },
  { category: "app", pattern: "api/src/*.ts" },
];

const byCategory = (categories, extra = {}) => ({ file: { categories, ...extra } });

const layers = {
  app: ["app", "core", "module"],
  module: ["core"],
  route: ["core"],
  handler: ["core"],
  service: ["core"],
  store: ["core"],
  model: ["core"],
  core: ["core"],
};

const SAME_DOMAIN = { captured: { domain: "{{ from.file.captured.domain }}" } };

const insideDomain = {
  module: ["route", "handler", "service", "store"],
  route: ["handler"],
  handler: ["service"],
  service: ["service"],
  store: ["model"],
};

const domainPolicies = Object.entries(insideDomain).map(([layer, targets]) => ({
  from: byCategory([layer]),
  allow: { to: byCategory(targets, SAME_DOMAIN) },
}));

const serviceKnowsStoreType = {
  from: byCategory(["service"]),
  allow: { to: byCategory(["store"], SAME_DOMAIN), dependency: { kind: "type" } },
};

const packages = {
  fastify: ["app", "core", "route", "handler"],
  "@fastify/*": ["app", "core"],
  mongoose: ["core", "store", "model"],
  bcryptjs: ["core"],
  zod: ["core"],
};

export const apiConfig = [
  {
    files: ["api/**/*.ts"],
    languageOptions: { globals: globals.node },
    rules: {
      "check-file/filename-naming-convention": ["error", { "api/**/*.ts": "KEBAB_CASE" }, { ignoreMiddleExtensions: true }],
    },
  },
  {
    files: ["api/src/**/*.ts"],
    settings: { "boundaries/files": files, "boundaries/include": ["api/src/**/*.ts"] },
    rules: {
      ...boundaryRules({ select: byCategory, layers, packages, extra: [...domainPolicies, serviceKnowsStoreType] }),
      "no-restricted-properties": [
        "error",
        { object: "process", property: "env", message: "Змінні оточення читає лише api/src/core/config.ts." },
      ],
    },
  },
  {
    files: ["api/src/**/*.model.ts"],
    rules: { "@typescript-eslint/no-unsafe-class-instance-assignment": "off" },
  },
  {
    files: ["api/src/core/config.ts"],
    rules: { "no-restricted-properties": "off" },
  },
  {
    files: ["api/scripts/*.ts"],
    rules: { "no-console": "off" },
  },
];

import globals from "globals";

import { boundaryRules } from "./boundaries.js";

const moduleFile = (type) => ({
  type,
  pattern: `api/src/modules/*/*.${type}.ts`,
  partialMatch: false,
  capture: ["domain", "name"],
});

const elements = [
  ...["route", "handler", "service", "store", "model"].map(moduleFile),
  { type: "module", pattern: "api/src/modules/*/index.ts", partialMatch: false, capture: ["domain"] },
  { type: "core", pattern: "api/src/core/*.ts", partialMatch: false },
  { type: "app", pattern: "api/src/*.ts", partialMatch: false },
];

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

const SAME_DOMAIN = { domain: "{{ from.element.captured.domain }}" };

const insideDomain = {
  module: ["route", "handler", "service", "store"],
  route: ["handler"],
  handler: ["service"],
  store: ["model"],
};

const domainPolicies = Object.entries(insideDomain).map(([layer, targets]) => ({
  from: { element: { types: [layer] } },
  allow: { to: { element: { types: targets, captured: SAME_DOMAIN } } },
}));

const serviceKnowsStoreType = {
  from: { element: { types: ["service"] } },
  allow: { to: { element: { types: ["store"], captured: SAME_DOMAIN } }, dependency: { kind: "type" } },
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
    settings: { "boundaries/elements": elements, "boundaries/include": ["api/src/**/*.ts"] },
    rules: {
      ...boundaryRules({ layers, packages, extra: [...domainPolicies, serviceKnowsStoreType] }),
      "no-restricted-properties": [
        "error",
        { object: "process", property: "env", message: "Змінні оточення читає лише api/src/core/config.ts." },
      ],
    },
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

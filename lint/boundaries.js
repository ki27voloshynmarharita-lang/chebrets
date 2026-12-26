const importsOf = (types) => ({ to: { element: { types } } });

const layerPolicy = ([layer, targets]) => ({ from: { element: { types: [layer] } }, allow: importsOf(targets) });

const packagePolicies = ([source, owners]) => [
  {
    disallow: { to: { module: { origin: "external", source } } },
    message: `Пакет ${source} дозволено лише в шарах: ${owners.join(", ")}.`,
  },
  {
    from: { element: { types: owners } },
    allow: { to: { module: { origin: "external", source } } },
  },
];

export const boundaryRules = ({ layers, packages, extra = [] }) => ({
  "boundaries/no-unknown-files": "error",
  "boundaries/dependencies": [
    "error",
    {
      default: "disallow",
      checkAllOrigins: true,
      checkUnknownLocals: true,
      message: "Імпорт порушує межі шарів, описані в docs/architecture.md.",
      policies: [
        { allow: { to: { module: { origin: ["core", "external"] } } } },
        ...Object.entries(packages).flatMap(packagePolicies),
        ...Object.entries(layers).map(layerPolicy),
        ...extra,
      ],
    },
  ],
});

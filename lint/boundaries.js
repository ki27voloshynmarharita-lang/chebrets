const byElementType = (types) => ({ element: { types } });

const packagePolicies =
  (select) =>
  ([source, owners]) => [
    {
      disallow: { to: { module: { origin: "external", source } } },
      message: `Пакет ${source} дозволено лише в шарах: ${owners.join(", ")}.`,
    },
    {
      from: select(owners),
      allow: { to: { module: { origin: "external", source } } },
    },
  ];

const layerPolicies =
  (select) =>
  ([layer, targets]) => ({ from: select([layer]), allow: { to: select(targets) } });

export const boundaryRules = ({ select = byElementType, layers = {}, packages, extra }) => ({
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
        ...Object.entries(packages).flatMap(packagePolicies(select)),
        ...Object.entries(layers).map(layerPolicies(select)),
        ...extra,
      ],
    },
  ],
});

const BOOLEAN_PREFIXES = ["is", "has", "can", "should", "was", "will"];

export const namingRules = ({ withComponents = false } = {}) => {
  const component = withComponents ? ["PascalCase"] : [];

  return {
    "@typescript-eslint/naming-convention": [
      "error",
      { selector: "default", format: ["camelCase"] },
      { selector: "import", format: ["camelCase", "PascalCase"] },
      { selector: "parameter", modifiers: ["unused"], format: null },
      { selector: "function", format: ["camelCase", ...component] },
      { selector: "variable", format: ["camelCase", "UPPER_CASE", ...component] },
      { selector: "variable", modifiers: ["destructured"], format: null },
      { selector: ["variable", "parameter"], types: ["boolean"], format: ["PascalCase"], prefix: BOOLEAN_PREFIXES },
      { selector: "typeLike", format: ["PascalCase"] },
      { selector: ["objectLiteralProperty", "typeProperty"], format: null },
    ],
  };
};

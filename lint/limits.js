export const FUNCTION_LINES = 40;
export const COMPONENT_LINES = 80;

const countCode = (max) => ["error", { max, skipBlankLines: true, skipComments: true }];

export const functionLength = (max) => ({ "max-lines-per-function": countCode(max) });

export const sizeRules = {
  ...functionLength(FUNCTION_LINES),
  "max-lines": countCode(200),
  complexity: ["error", 8],
  "sonarjs/cognitive-complexity": ["error", 10],
  "max-depth": ["error", 3],
  "max-params": ["error", 3],
  "max-statements": ["error", 15],
  "max-nested-callbacks": ["error", 3],
};

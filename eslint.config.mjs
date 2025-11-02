import { FlatCompat } from "@eslint/eslintrc";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const compat = new FlatCompat({ baseDirectory: __dirname });

const config = [
  {
    ignores: ["**/src/generated/**", "**/prisma/**", "**/dist/**", "**/.next/**", "**/node_modules/**", "**/eslint.config.mjs"]
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    languageOptions: {
      parserOptions: {
        project: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      semi: ["error", "never"],
      quotes: ["warn", "double"],
      indent: ["warn", 2],
      curly: "warn",
      "object-curly-spacing": ["error", "always"],
      "arrow-parens": ["error", "always"],
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/explicit-module-boundary-types": "off",
      // "@typescript-eslint/no-misused-promises": "error",
      "react/display-name": "warn",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      // "import/order": ["error", { groups: ["type", "builtin","external","internal"], "newlines-between":"always"}],
      "no-console": "warn",
      eqeqeq: ["error", "always"],
      "no-var": "error",
      "prefer-const": "error"
    }
  }
];

export default config
import { createRequire } from "node:module";
import js from "@eslint/js";
import prettier from "eslint-plugin-prettier/recommended";
import globals from "globals";
import hooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";
const require = createRequire(import.meta.url);
const next = require("@next/eslint-plugin-next");
export default tseslint.config(
  { plugins: { "@next/next": next } },
  {
    ignores: [
      "dist/**",
      ".preview/**",
      ".next/**",
      ".open-next/**",
      ".wrangler/**",
      ".migration/**",
      ".tanstack/**",
      "next-env.d.ts",
    ],
  },
  {
    files: ["**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    plugins: { "react-hooks": hooks, "@next/next": next },
    rules: {
      ...hooks.configs.recommended.rules,
      ...next.configs.recommended.rules,
      "@typescript-eslint/no-unused-vars": "off",
      "@next/next/no-img-element": "off",
      "@next/next/no-page-custom-font": "off",
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  prettier,
  // Preserve this existing test byte-for-byte; its original formatting predates the migration.
  { files: ["src/test/server-plans.test.ts"], rules: { "prettier/prettier": "off" } },
);

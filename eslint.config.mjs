import css from "@eslint/css";
import { defineConfig } from "eslint/config";
import eslintParserHTML from "@html-eslint/parser";
import eslintPluginBetterTailwindcss from "eslint-plugin-better-tailwindcss";
import html from "@html-eslint/eslint-plugin";
import prettier from "eslint-config-prettier/flat";
import { tailwind4 } from "tailwind-csstree";

/** @type {import("eslint").Linter.Config[]} */
export default defineConfig([
  {
    settings: {
      "better-tailwindcss": {
        entryPoint: "src/css/style.css",
      },
    },
  },
  {
    files: ["**/*.html"],
    language: "html/html",
    plugins: { html },
    extends: [
      "html/recommended",
      eslintPluginBetterTailwindcss.configs.recommended,
    ],
    rules: {
      "html/require-closing-tags": ["error", { selfClosing: "always" }],
      "better-tailwindcss/enforce-consistent-line-wrapping": "off",
    },
    languageOptions: {
      parser: eslintParserHTML,
    },
  },
  {
    files: ["**/*.css"],
    language: "css/css",
    plugins: { css },
    extends: [
      "css/recommended",
      eslintPluginBetterTailwindcss.configs.recommended,
    ],
    languageOptions: {
      customSyntax: tailwind4,
      tolerant: true,
    },
  },
  prettier,
]);

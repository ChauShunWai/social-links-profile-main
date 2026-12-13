import css from "@eslint/css";
import { defineConfig, includeIgnoreFile } from "eslint/config";
import eslintParserHTML from "@html-eslint/parser";
import eslintPluginBetterTailwindcss from "eslint-plugin-better-tailwindcss";
import { fileURLToPath } from "node:url";
import html from "@html-eslint/eslint-plugin";
import prettier from "eslint-config-prettier/flat";
import { tailwind4 } from "tailwind-csstree";

const gitignorePath = fileURLToPath(new URL(".gitignore", import.meta.url));

/** @type {import("eslint").Linter.Config[]} */
export default defineConfig([
  includeIgnoreFile(gitignorePath, { gitignoreResolution: true }),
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

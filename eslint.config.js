// @ts-check
import comments from "@eslint-community/eslint-plugin-eslint-comments/configs";
import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import astro from "eslint-plugin-astro";
import { createNodeResolver, importX } from "eslint-plugin-import-x";
import playwright from "eslint-plugin-playwright";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  {
    ignores: [
      "dist/",
      ".astro/",
      "node_modules/",
      ".netlify/",
      "playwright-report/",
      "test-results/",
      ".lighthouseci/",
      // Other agent sessions' worktrees: whole copies of the project with their own node_modules.
      ".claude/worktrees/",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  ...astro.configs.recommended,
  ...astro.configs["jsx-a11y-strict"],
  comments.recommended,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      parserOptions: {
        project: true,
        tsconfigRootDir: import.meta.dirname,
        extraFileExtensions: [".astro"],
      },
    },
    rules: {
      "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
      "@typescript-eslint/consistent-type-definitions": "off",
      // A hidden type error comes back at runtime: fix the type.
      "@typescript-eslint/ban-ts-comment": ["error", { "ts-expect-error": true }],
      "@eslint-community/eslint-comments/require-description": ["error", { ignore: ["eslint-enable"] }],
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXAttribute[name.name='style']",
          message:
            "No inline styles: use a component prop or a class with design tokens, so the design stays consistent.",
        },
      ],
    },
  },
  {
    // Astro templates are type-checked by `astro check`; the ESLint parser can't
    // see component types there, which would make these rules report noise.
    files: ["**/*.astro"],
    rules: {
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-return": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "@typescript-eslint/no-unsafe-argument": "off",
      "@typescript-eslint/no-unsafe-call": "off",
    },
  },
  {
    files: ["**/*.astro/*.ts", "*.astro/*.ts"],
    languageOptions: { parserOptions: { project: null, projectService: false } },
    ...tseslint.configs.disableTypeChecked,
  },
  {
    files: ["**/*.js", "**/*.mjs"],
    ...tseslint.configs.disableTypeChecked,
  },
  {
    files: ["src/**/*.ts", "scripts/**/*.ts"],
    plugins: { "import-x": importX },
    settings: {
      "import-x/resolver-next": [createNodeResolver({ extensions: [".ts", ".js"] })],
      "import-x/parsers": { "@typescript-eslint/parser": [".ts"] },
    },
    rules: { "import-x/no-cycle": "error" },
  },
  {
    // Which way imports go: pages -> layouts -> sections -> ui -> lib, config and data.
    files: ["src/{lib,config,data}/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/components/**", "**/layouts/**", "**/pages/**"],
              message: "Helpers and settings don't know the interface: pass the value in, or move the code there.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/components/ui/**/*.astro"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/sections/**", "**/layouts/**", "**/pages/**"],
              message: "Shared blocks don't know this site's sections or pages: take the content as a prop or slot.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["tests/**/*.ts"],
    plugins: { playwright },
    rules: {
      "playwright/expect-expect": ["error", { assertFunctionNames: ["expectAccessible"] }],
      // Skipping when a site has no such component is fine; switching a test off is not.
      "playwright/no-skipped-test": ["error", { allowConditional: true }],
      "playwright/no-focused-test": "error",
    },
  },
);

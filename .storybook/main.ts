import type { StorybookConfig } from "@storybook/nextjs";

const config: StorybookConfig = {
  framework: {
    name: "@storybook/nextjs",
    options: {},
  },

  /**
   * Colocated stories:
   * - src/** / *.stories.tsx|ts|jsx|js
   *
   * (Also includes MDX if you decide to add docs later.)
   */
  stories: [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|ts|tsx)",
  ],

  /**
   * You asked to skip `@storybook/addon-essentials`.
   * Keep this minimal; you can add more addons later as needed.
   */
  addons: ["@storybook/addon-links"],

  /**
   * Automatically picks up any static files you may want to reference in stories.
   */
  staticDirs: ["../public"],

  docs: {
    autodocs: false,
  },

  typescript: {
    reactDocgen: "react-docgen-typescript",
  },
};

export default config;
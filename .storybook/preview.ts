import type { Preview } from "storybook";

/**
 * Global Storybook preview configuration.
 *
 * Note: For Next.js apps, `@storybook/nextjs` handles most of the framework
 * integration automatically (routing, image, webpack, etc.).
 */
const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    nextjs: {
      appDirectory: true,
    },
  },
};

export default preview;

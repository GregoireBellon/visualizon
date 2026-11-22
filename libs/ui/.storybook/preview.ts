import type { Preview } from "storybook-solidjs-vite";
import { withThemeByClassName } from "@storybook/addon-themes";

import "../src/styles/globals.css";

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        order: ["layouts", "forms", "ui", ["general", "navigation", "media", "content"]],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: { light: "", dark: "dark" },
      defaultTheme: "light",
    }),
  ],
};

export default preview;

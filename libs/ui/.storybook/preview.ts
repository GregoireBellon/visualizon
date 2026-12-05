import type { Preview } from "storybook-solidjs-vite";
import "../src/styles/globals.css";

const preview: Preview = {
  parameters: { layout: "fullscreen", controls: { expanded: true } },
};
export default preview;

import type { Meta, StoryObj } from "storybook-solidjs-vite";

import { Button, buttonVariantsConfig } from "./button.component";

const variants = Object.keys(
  buttonVariantsConfig.variant,
) as (keyof typeof buttonVariantsConfig.variant)[];
const sizes = Object.keys(buttonVariantsConfig.size) as (keyof typeof buttonVariantsConfig.size)[];

const meta = {
  title: "ui/general/Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "Join online" },
  argTypes: {
    variant: { control: "select", options: variants },
    size: { control: "select", options: sizes },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div class="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Button {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div class="flex flex-wrap items-center gap-3">
      {sizes.map((size) => (
        <Button {...args} size={size} aria-label={size === "icon" ? "Add" : undefined}>
          {size === "icon" ? "+" : size}
        </Button>
      ))}
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const States: Story = {
  render: (args) => (
    <div class="p-8 bg-background flex flex-wrap gap-4">
      <Button {...args}>Join online</Button>
      <Button {...args} variant="outline">
        View profile
      </Button>
      <Button {...args} disabled>
        Unavailable
      </Button>
    </div>
  ),
};

export const Dark: Story = {
  render: (args) => (
    <div data-theme="welcome" data-mode="dark" class="p-8 bg-background text-foreground">
      <Button {...args} />
    </div>
  ),
};

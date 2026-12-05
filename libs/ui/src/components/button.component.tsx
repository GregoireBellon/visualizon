import type { ComponentProps } from "@solidjs/web";
import { omit } from "solid-js";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "#lib/utils";

export const buttonVariantsConfig = {
  variant: {
    primary: "bg-primary text-primary-foreground hover:brightness-95",
    secondary: "bg-secondary text-secondary-foreground hover:brightness-95",
    outline: "border-input bg-surface hover:bg-muted",
    ghost: "hover:bg-muted",
    error: "bg-destructive text-destructive-foreground hover:brightness-95",
    link: "text-link underline-offset-4 hover:underline",
  },
  size: {
    sm: "h-8 gap-1 px-3 text-xs",
    md: "h-10 gap-2 px-4 text-sm",
    lg: "h-12 gap-2 px-6 text-base",
    icon: "size-10",
  },
};
export const buttonVariants = cva(
  "ui-button rounded-3xl font-sans inline-flex shrink-0 items-center justify-center border border-transparent font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: buttonVariantsConfig,
    defaultVariants: { variant: "primary", size: "md" },
  },
);
export type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

export function Button(props: ButtonProps) {
  return (
    <button
      type="button"
      {...omit(props, "class", "variant", "size")}
      data-slot="button"
      class={cn(buttonVariants({ variant: props.variant, size: props.size }), props.class)}
    />
  );
}

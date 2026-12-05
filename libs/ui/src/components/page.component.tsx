import { cn } from "#lib/utils";
import type { ComponentProps } from "@solidjs/web";
import { omit } from "solid-js";

export function Page(props: ComponentProps<"main">) {
  return (
    <main
      {...omit(props, "class")}
      class={cn("min-h-screen bg-background text-base text-foreground", props.class)}
    />
  );
}

import { cn } from "#lib/utils";
import type { ComponentProps } from "@solidjs/web";
import { omit } from "solid-js";

export function Container(props: ComponentProps<"div">) {
  return <div {...omit(props, "class")} class={cn("mx-auto w-full max-w-7xl px-4", props.class)} />;
}

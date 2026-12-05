import { cn } from "#lib/utils";
import type { ComponentProps } from "@solidjs/web";
import { omit } from "solid-js";

export function Card(props: ComponentProps<"div">) {
  return (
    <div
      {...omit(props, "class")}
      data-slot="card"
      class={cn("rounded-xl border bg-card text-card-foreground", props.class)}
    />
  );
}

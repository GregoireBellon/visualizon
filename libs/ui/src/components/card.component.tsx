import { cn } from "#lib/utils";
import type { ComponentProps } from "@solidjs/web";
import { omit, type ParentProps } from "solid-js";

export function Card(props: ComponentProps<"div">) {
  return (
    <div
      {...omit(props, "class")}
      data-slot="card"
      class={cn("rounded-xl border bg-card text-card-foreground", props.class)}
    />
  );
}

export function CardGallery(props: ParentProps) {
  return (
    <div class="grid max-w-[59rem] grid-cols-[repeat(auto-fit,minmax(min(100%,max(16rem,calc((100%-2rem)/3))),1fr))] items-start gap-4">
      {props.children}
    </div>
  );
}

import { Heading } from "#components/heading";
import { cn } from "#lib/utils";
import type { ParentProps } from "solid-js";

export function Section(props: ParentProps<{ id: string; title: string; class?: string }>) {
  return (
    <section class={cn("grid min-w-0 gap-2", props.class)} aria-labelledby={props.id}>
      <Heading level={2} id={props.id}>
        <a class="text-inherit hover:underline" href={`#${encodeURIComponent(props.id)}`}>
          {props.title}
        </a>
      </Heading>
      {props.children}
    </section>
  );
}

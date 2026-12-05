import { Heading } from "#components/heading";
import type { ParentProps } from "solid-js";

export function Section(props: ParentProps<{ id: string; title: string }>) {
  return (
    <section class="grid min-w-0 gap-2" aria-labelledby={props.id}>
      <Heading level={2} id={props.id}>
        <a class="text-inherit hover:underline" href={`#${encodeURIComponent(props.id)}`}>
          {props.title}
        </a>
      </Heading>
      {props.children}
    </section>
  );
}

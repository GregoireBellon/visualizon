import { Section } from "#components/section";
import { cleanRichText } from "#lib/content";
import { cn } from "#lib/utils";
import { Show } from "solid-js";

export function RichTextSection(props: {
  id: string;
  title: string;
  html: string | null;
  contentClass?: string;
}) {
  const content = () => cleanRichText(props.html ?? "").trim();

  return (
    <Show when={content()}>
      {(html) => (
        <Section id={props.id} title={props.title}>
          <div
            class={cn(
              "wrap-anywhere [&>*+*]:mt-3 [&_a]:underline [&_ol]:list-decimal [&_ol]:ps-6 [&_pre]:overflow-x-auto [&_ul]:list-disc [&_ul]:ps-6",
              props.contentClass,
            )}
            innerHTML={html()}
          />
        </Section>
      )}
    </Show>
  );
}

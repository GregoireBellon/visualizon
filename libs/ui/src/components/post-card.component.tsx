import { Card } from "#components/card";
import { Picture, type ImageSource } from "#components/picture";
import type { Component, ParentProps } from "solid-js";

export type PostCardProps = {
  title: string;
  excerpt?: string;
  date?: { datetime: string; label: string };
  cover?: ImageSource;
  link: Component<ParentProps<{ class: string }>>;
};

export function PostCard(props: PostCardProps) {
  return (
    <article class="group/post-card w-full max-w-[19rem] min-w-0 rounded-xl outline-ring outline-offset-3 has-[a:focus-visible]:outline-3">
      <Card class="relative grid gap-2.5 p-3 text-base leading-normal wrap-anywhere">
        <Picture
          class="aspect-2/1 w-full rounded-[calc(var(--radius)*0.7)] bg-muted object-contain [&[hidden]]:hidden"
          src={props.cover?.src}
          alt={props.cover?.alt}
          width={props.cover?.width}
          height={props.cover?.height}
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
        />
        <h3 class="font-heading text-lg/[1.3] font-semibold text-pretty">
          <props.link class="text-inherit no-underline after:absolute after:inset-0 group-hover/post-card:text-link group-hover/post-card:underline focus-visible:text-link focus-visible:underline focus-visible:outline-hidden">
            {props.title}
          </props.link>
        </h3>
        {props.excerpt && <p class="line-clamp-2 text-pretty">{props.excerpt}</p>}
        <footer class="mt-1.5 flex items-center justify-between gap-3 text-sm text-muted-foreground">
          {props.date && <time datetime={props.date.datetime}>Publié le {props.date.label}</time>}
          <span class="ms-auto text-xl/none text-link" aria-hidden="true">
            →
          </span>
        </footer>
      </Card>
    </article>
  );
}

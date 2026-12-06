import { CardGallery } from "@libs/ui/components/card";
import { PostCard } from "@libs/ui/components/post-card";
import { For, Show } from "solid-js";
import type { PublicProfilePost } from "../../lib/profile/post-cards";
import { archiveCardTransition } from "./profile-transitions";

export function ProfilePostResults(props: {
  posts: PublicProfilePost[] | undefined;
  page?: number;
  previewCount?: number;
}) {
  const count = () => props.posts?.length ?? 0;
  const previewCount = () => (props.page === undefined ? count() : props.previewCount);

  return (
    <Show
      when={props.posts?.length}
      fallback={
        <p class="rounded-md border border-border bg-surface px-4 py-4 text-sm text-muted-foreground">
          {props.posts === undefined
            ? "Impossible de charger les publications pour le moment."
            : (props.page ?? 1) > 1
              ? "Aucune publication sur cette page."
              : "Aucune publication pour le moment."}
        </p>
      }
    >
      <CardGallery>
        <For each={props.posts}>
          {(post, index) => (
            <PostCard
              title={post.title}
              excerpt={post.excerpt}
              date={post.date}
              cover={post.cover}
              link={(linkProps) => (
                <a
                  class={linkProps.class}
                  href={post.href}
                  {...archiveCardTransition(index(), count(), previewCount())}
                >
                  {linkProps.children}
                </a>
              )}
            />
          )}
        </For>
      </CardGallery>
    </Show>
  );
}

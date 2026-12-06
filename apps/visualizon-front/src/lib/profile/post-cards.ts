import type { PostShortFragment } from "@libs/mobilizon";
import type { PostCardProps } from "@libs/ui/components/post-card";
import { plainText } from "@libs/ui/lib/content";

export type PublicProfilePost = Omit<PostCardProps, "link"> & { id: string; href: string };

const publicationDate = new Intl.DateTimeFormat("fr-FR", {
  timeZone: "Europe/Paris",
  dateStyle: "long",
});

export function postCards(posts: (PostShortFragment | null)[]) {
  const cards: PublicProfilePost[] = [];

  for (const post of posts) {
    const title = post?.title?.trim();
    const href = post?.url?.trim();
    if (!post?.id || !title || !href || !/^https?:\/\//i.test(href)) continue;

    const body = plainText(post.body ?? "");
    const excerpt = body.length > 240 ? `${body.slice(0, 240).trimEnd()}…` : body;
    const published = Date.parse(post.publishAt ?? "");
    cards.push({
      id: post.id,
      href,
      title,
      excerpt,
      date:
        post.publishAt && Number.isFinite(published)
          ? { datetime: post.publishAt, label: publicationDate.format(published) }
          : undefined,
      cover: post.picture?.url
        ? {
            src: post.picture.url,
            alt: post.picture.alt?.trim(),
            width: post.picture.metadata?.width ?? undefined,
            height: post.picture.metadata?.height ?? undefined,
          }
        : undefined,
    });
  }

  return cards;
}

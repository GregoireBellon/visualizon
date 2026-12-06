import { mobilizonProfileHref } from "@libs/mobilizon/profile";
import { createFileRoute } from "@tanstack/solid-router";

export const Route = createFileRoute("/@{$username}/")({
  head: ({ params }) => ({
    links: [{ rel: "canonical", href: mobilizonProfileHref(params.username) }],
  }),
});

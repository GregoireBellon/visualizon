import { mobilizonProfileHref } from "@libs/mobilizon/profile";
import { createFileRoute, getRouteApi } from "@tanstack/solid-router";
import { Show } from "solid-js";
import { ProfileEventResults } from "../components/pages/profile-events";

const profileRoute = getRouteApi("/@{$username}");

export const Route = createFileRoute("/@{$username}/")({
  head: ({ params }) => ({
    links: [{ rel: "canonical", href: mobilizonProfileHref(params.username) }],
  }),
  component: ProfilePreviewRoute,
});

function ProfilePreviewRoute() {
  const data = profileRoute.useLoaderData();
  const search = Route.useSearch();
  const period = () => search().period ?? data().defaultPeriod;

  return (
    <Show when={data().profile.type === "GROUP"}>
      <ProfileEventResults events={data().previews?.[period()]} period={period()} />
    </Show>
  );
}

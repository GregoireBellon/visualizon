import { mobilizonProfileHref } from "@libs/mobilizon/profile";
import { fetchPublicProfile } from "@libs/mobilizon/profile/fetch";
import { createFileRoute, notFound } from "@tanstack/solid-router";
import { createServerFn } from "@tanstack/solid-start";
import { PublicProfile } from "../components/pages/public-profile";

const getPublicProfile = createServerFn({ method: "GET" })
  .validator((username: string) => username)
  .handler(async ({ data: username }) => {
    const profile = await fetchPublicProfile(username);
    if (!profile) throw notFound();
    return profile;
  });

export const Route = createFileRoute("/@{$username}")({
  loader: ({ params }) => getPublicProfile({ data: params.username }),
  head: ({ params }) => ({
    links: [{ rel: "canonical", href: mobilizonProfileHref(params.username) }],
  }),
  component: ProfileRoute,
});

function ProfileRoute() {
  const profile = Route.useLoaderData();
  const params = Route.useParams();

  return <PublicProfile profile={profile()} sourceHref={mobilizonProfileHref(params().username)} />;
}

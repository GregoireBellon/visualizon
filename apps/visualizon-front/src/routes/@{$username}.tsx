import { mobilizonProfileHref, type GroupEventPeriod } from "@libs/mobilizon/profile";
import { fetchPublicGroupEvents, fetchPublicProfile } from "@libs/mobilizon/profile/fetch";
import { createFileRoute, notFound, Outlet, useChildMatches } from "@tanstack/solid-router";
import { createServerFn } from "@tanstack/solid-start";
import { Show } from "solid-js";
import { ProfileEventsSection } from "../components/pages/profile-events";
import { PublicProfile } from "../components/pages/public-profile";
import { eventCards } from "../lib/profile/event-cards";
import { profileSearchSchema, profileUsernameSchema } from "../lib/validation/profile";

const getPublicProfile = createServerFn({ method: "GET" })
  .validator(profileUsernameSchema)
  .handler(async ({ data: username }) => {
    const profile = await fetchPublicProfile(username);
    if (!profile) throw notFound();

    const now = Date.now();
    const events =
      profile.type === "GROUP"
        ? await fetchPublicGroupEvents(username, now).catch(() => null)
        : null;
    const previews = events && {
      upcoming: eventCards(events.upcoming, now),
      past: eventCards(events.past, now),
    };
    const defaultPeriod: GroupEventPeriod =
      !previews?.upcoming.length && previews?.past.length ? "past" : "upcoming";
    return { profile, now, previews, defaultPeriod };
  });

export const Route = createFileRoute("/@{$username}")({
  validateSearch: profileSearchSchema,
  staleTime: 30_000,
  loader: ({ params }) => getPublicProfile({ data: params.username }),
  component: ProfileRoute,
});

function ProfileRoute() {
  const data = Route.useLoaderData();
  const params = Route.useParams();
  const search = Route.useSearch();
  const archive = useChildMatches({
    select: (matches) => matches.some((match) => match.routeId === "/@{$username}/events"),
  });

  return (
    <PublicProfile profile={data().profile} sourceHref={mobilizonProfileHref(params().username)}>
      <Show when={data().profile.type === "GROUP"} fallback={<Outlet />}>
        <ProfileEventsSection
          username={params().username}
          archive={archive()}
          period={search().period ?? (archive() ? "upcoming" : data().defaultPeriod)}
        >
          <Outlet />
        </ProfileEventsSection>
      </Show>
    </PublicProfile>
  );
}

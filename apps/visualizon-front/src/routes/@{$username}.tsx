import { mobilizonProfileHref, type GroupEventPeriod } from "@libs/mobilizon/profile";
import { fetchPublicGroupOverview, fetchPublicProfile } from "@libs/mobilizon/profile/fetch";
import { createFileRoute, notFound, Outlet, useChildMatches } from "@tanstack/solid-router";
import { createServerFn } from "@tanstack/solid-start";
import { Show } from "solid-js";
import { ProfileArchiveSection } from "../components/pages/profile-archive";
import { ProfileEventResults, ProfileEventsSection } from "../components/pages/profile-events";
import { ProfilePostResults } from "../components/pages/profile-posts";
import { PublicProfile } from "../components/pages/public-profile";
import { eventCards } from "../lib/profile/event-cards";
import { profileLocation } from "../lib/profile/location";
import { postCards } from "../lib/profile/post-cards";
import { profileSearchSchema, profileUsernameSchema } from "../lib/validation/profile";

const getPublicProfile = createServerFn({ method: "GET" })
  .validator(profileUsernameSchema)
  .handler(async ({ data: username }) => {
    const profile = await fetchPublicProfile(username);
    if (!profile) throw notFound();

    const now = Date.now();
    const group =
      profile.type === "GROUP"
        ? await fetchPublicGroupOverview(username, now).catch(() => null)
        : null;
    const previews = group && {
      upcoming: eventCards(group.upcoming, now),
      past: eventCards(group.past, now),
    };
    const location = profileLocation(group?.address);
    const defaultPeriod: GroupEventPeriod =
      !previews?.upcoming.length && previews?.past.length ? "past" : "upcoming";
    const postPreview = group ? postCards(group.posts) : undefined;
    return { profile, now, previews, defaultPeriod, postPreview, location };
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
  const activeChild = useChildMatches({ select: (matches) => matches[0]?.routeId });
  const eventsArchive = () => activeChild() === "/@{$username}/events";
  const postsArchive = () => activeChild() === "/@{$username}/p";
  const period = () => search().period ?? data().defaultPeriod;
  const showEventPreview = () => {
    const previews = data().previews;
    return !previews || previews.upcoming.length > 0 || previews.past.length > 0;
  };

  return (
    <PublicProfile
      profile={data().profile}
      sourceHref={mobilizonProfileHref(params().username)}
      location={eventsArchive() || postsArchive() ? null : data().location}
    >
      <Show when={data().profile.type === "GROUP"} fallback={<Outlet />}>
        <Show when={!postsArchive() && (eventsArchive() || showEventPreview())}>
          <ProfileEventsSection
            username={params().username}
            archive={eventsArchive()}
            period={period()}
          >
            {eventsArchive() ? (
              <Outlet />
            ) : (
              <ProfileEventResults events={data().previews?.[period()]} period={period()} />
            )}
          </ProfileEventsSection>
        </Show>
        <Show when={!eventsArchive() && (postsArchive() || data().postPreview?.length !== 0)}>
          <ProfileArchiveSection
            section="posts"
            username={params().username}
            archive={postsArchive()}
            period={period()}
          >
            {postsArchive() ? <Outlet /> : <ProfilePostResults posts={data().postPreview} />}
          </ProfileArchiveSection>
        </Show>
      </Show>
    </PublicProfile>
  );
}

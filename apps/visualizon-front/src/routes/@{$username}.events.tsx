import { mobilizonProfileHref } from "@libs/mobilizon/profile";
import { fetchPublicGroupEventPage } from "@libs/mobilizon/profile/fetch";
import { createFileRoute, getRouteApi, notFound } from "@tanstack/solid-router";
import { createServerFn } from "@tanstack/solid-start";
import { ProfileArchivePagination } from "../components/pages/profile-archive";
import { ProfileEventResults } from "../components/pages/profile-events";
import { firstPage, paginationSearchSchema } from "../lib/pagination";
import { eventCards } from "../lib/profile/event-cards";
import { profileEventPageInputSchema } from "../lib/validation/profile";

const profileRoute = getRouteApi("/@{$username}");

const getEventPage = createServerFn({ method: "GET" })
  .validator(profileEventPageInputSchema)
  .handler(async ({ data }) => {
    const result = await fetchPublicGroupEventPage(
      data.username,
      data.period,
      data.page,
      data.now,
    ).catch(() => null);
    return {
      events: result ? eventCards(result.events, data.now) : undefined,
      hasNext: result?.hasNext ?? false,
    };
  });

export const Route = createFileRoute("/@{$username}/events")({
  validateSearch: paginationSearchSchema,
  loaderDeps: ({ search }) => ({
    page: search.page ?? firstPage,
    period: search.period,
  }),
  preloadStaleTime: 30_000,
  loader: async ({ params, deps, parentMatchPromise }) => {
    const { loaderData } = await parentMatchPromise;
    if (loaderData?.profile.type !== "GROUP") throw notFound();

    const period = deps.period ?? loaderData.defaultPeriod;
    const result = await getEventPage({
      data: { username: params.username, page: deps.page, period, now: loaderData.now },
    });
    return { ...result, period };
  },
  head: ({ params }) => ({
    links: [{ rel: "canonical", href: `${mobilizonProfileHref(params.username)}/events` }],
  }),
  component: ProfileArchiveRoute,
});

function ProfileArchiveRoute() {
  const data = Route.useLoaderData();
  const profile = profileRoute.useLoaderData();
  const params = Route.useParams();
  const deps = Route.useLoaderDeps();
  const preview = () => profile().previews?.[data().period] ?? [];
  const events = () => {
    const archive = data().events;
    const previewEvents = preview();
    if (!archive || !previewEvents.length) return archive;

    // Mobilizon can reorder events with the same start time between requests.
    const remaining = archive.filter(
      (event) => !previewEvents.some(({ uuid }) => uuid === event.uuid),
    );
    return deps().page === firstPage ? [...previewEvents, ...remaining] : remaining;
  };

  return (
    <>
      <ProfileEventResults
        events={events()}
        period={data().period}
        page={deps().page}
        previewCount={deps().page === firstPage ? preview().length : undefined}
      />
      <ProfileArchivePagination
        section="events"
        username={params().username}
        period={data().period}
        page={deps().page}
        hasNext={data().hasNext}
      />
    </>
  );
}

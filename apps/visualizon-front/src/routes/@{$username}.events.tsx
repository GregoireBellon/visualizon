import { mobilizonProfileHref } from "@libs/mobilizon/profile";
import { fetchPublicGroupEventPage } from "@libs/mobilizon/profile/fetch";
import { buttonVariants } from "@libs/ui/components/button";
import { createFileRoute, getRouteApi, Link, notFound } from "@tanstack/solid-router";
import { createServerFn } from "@tanstack/solid-start";
import { createMemo, Show } from "solid-js";
import { ProfileEventResults } from "../components/pages/profile-events";
import { firstPage, paginationLinks, paginationSearchSchema } from "../lib/pagination";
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
    period: search.period ?? "upcoming",
  }),
  preloadStaleTime: 30_000,
  loader: async ({ params, deps, parentMatchPromise }) => {
    const parent = await parentMatchPromise;
    if (parent.loaderData?.profile.type !== "GROUP") throw notFound();

    return getEventPage({
      data: { username: params.username, ...deps, now: parent.loaderData.now },
    });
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
  const links = createMemo(() => paginationLinks(deps().page, data().hasNext));
  const preview = () => profile().previews?.[deps().period] ?? [];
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
        period={deps().period}
        page={deps().page}
        previewCount={deps().page === firstPage ? preview().length : undefined}
      />
      <Show when={links().previous || links().next}>
        <nav aria-label="Pages d’événements" class="flex flex-wrap items-center gap-3">
          <Show when={links().previous}>
            {(previous) => (
              <Link
                to="/@{$username}/events"
                params={params()}
                search={{ ...previous(), period: deps().period }}
                hash="evenements"
                class={buttonVariants({ variant: "outline" })}
              >
                <span aria-hidden="true">←</span> Précédent
              </Link>
            )}
          </Show>
          <span class="text-sm text-muted-foreground">Page {deps().page}</span>
          <Show when={links().next}>
            {(next) => (
              <Link
                to="/@{$username}/events"
                params={params()}
                search={{ ...next(), period: deps().period }}
                hash="evenements"
                class={buttonVariants({ variant: "outline" })}
              >
                Suivant <span aria-hidden="true">→</span>
              </Link>
            )}
          </Show>
        </nav>
      </Show>
    </>
  );
}

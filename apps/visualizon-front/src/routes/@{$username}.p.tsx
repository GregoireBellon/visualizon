import { mobilizonProfileHref } from "@libs/mobilizon/profile";
import { fetchPublicGroupPostPage } from "@libs/mobilizon/profile/fetch";
import { buttonVariants } from "@libs/ui/components/button";
import { createFileRoute, getRouteApi, notFound, useLocation } from "@tanstack/solid-router";
import { createServerFn } from "@tanstack/solid-start";
import { ProfileArchivePagination } from "../components/pages/profile-archive";
import { ProfilePostResults } from "../components/pages/profile-posts";
import { firstPage, paginationSearchSchema } from "../lib/pagination";
import { postCards } from "../lib/profile/post-cards";
import { profilePostPageInputSchema } from "../lib/validation/profile";

const profileRoute = getRouteApi("/@{$username}");

const getPostPage = createServerFn({ method: "GET" })
  .validator(profilePostPageInputSchema)
  .handler(async ({ data }) => {
    const result = await fetchPublicGroupPostPage(data.username, data.page);
    return {
      posts: postCards(result.posts),
      hasNext: result.hasNext,
    };
  });

export const Route = createFileRoute("/@{$username}/p")({
  validateSearch: paginationSearchSchema,
  loaderDeps: ({ search }) => ({ page: search.page ?? firstPage }),
  preloadStaleTime: 30_000,
  loader: async ({ params, deps, parentMatchPromise }) => {
    const parent = await parentMatchPromise;
    if (parent.loaderData?.profile.type !== "GROUP") throw notFound();

    return getPostPage({ data: { username: params.username, page: deps.page } });
  },
  head: ({ params }) => ({
    links: [{ rel: "canonical", href: `${mobilizonProfileHref(params.username)}/p` }],
  }),
  component: ProfilePostArchiveRoute,
  errorComponent: ProfilePostArchiveError,
});

function ProfilePostArchiveError() {
  // Drop the fragment so retrying requests the page again instead of scrolling.
  const retryHref = useLocation({ select: ({ pathname, searchStr }) => `${pathname}${searchStr}` });

  return (
    <div class="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-surface px-4 py-4 text-sm text-muted-foreground">
      <p role="alert">Impossible de charger les publications pour le moment.</p>
      <a href={retryHref()} class={buttonVariants({ variant: "outline", size: "sm" })}>
        Réessayer
      </a>
    </div>
  );
}

function ProfilePostArchiveRoute() {
  const data = Route.useLoaderData();
  const profile = profileRoute.useLoaderData();
  const params = Route.useParams();
  const search = Route.useSearch();
  const deps = Route.useLoaderDeps();
  const previewCount = () => {
    if (deps().page !== firstPage) return;

    const preview = profile().postPreview ?? [];
    const archive = data().posts;
    const mismatch = preview.findIndex((post, index) => archive[index]?.id !== post.id);
    return mismatch === -1 ? preview.length : mismatch;
  };

  return (
    <>
      <ProfilePostResults posts={data().posts} page={deps().page} previewCount={previewCount()} />
      <ProfileArchivePagination
        section="posts"
        username={params().username}
        period={search().period}
        page={deps().page}
        hasNext={data().hasNext}
      />
    </>
  );
}

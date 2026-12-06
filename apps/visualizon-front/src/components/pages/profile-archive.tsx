import type { GroupEventPeriod } from "@libs/mobilizon/profile";
import { buttonVariants } from "@libs/ui/components/button";
import { Heading } from "@libs/ui/components/heading";
import type { JSX } from "@solidjs/web";
import { Link } from "@tanstack/solid-router";
import { createMemo, Show, type ParentProps } from "solid-js";
import { paginationLinks } from "../../lib/pagination";
import { useProfileViewTransition } from "./profile-transitions";

const archiveSections = {
  events: {
    title: "Événements",
    route: "/@{$username}/events",
    hash: "evenements",
    seeAll: "Voir tous les événements",
    paginationLabel: "Pages d’événements",
  },
  posts: {
    title: "Publications",
    route: "/@{$username}/p",
    hash: "publications",
    seeAll: "Voir toutes les publications",
    paginationLabel: "Pages de publications",
  },
} as const;

type ArchiveNavigationProps = {
  section: keyof typeof archiveSections;
  username: string;
  period?: GroupEventPeriod;
};

export function ProfileArchiveSection(
  props: ParentProps<
    ArchiveNavigationProps & { archive: boolean; controls?: JSX.Element; resultsId?: string }
  >,
) {
  const viewTransition = useProfileViewTransition();
  const section = () => archiveSections[props.section];

  return (
    <section aria-labelledby={section().hash} class="grid min-w-0 max-w-[59rem] gap-4">
      <div
        data-profile-archive-heading=""
        class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3"
      >
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Heading level={2} id={section().hash}>
            <a class="text-inherit hover:underline" href={`#${section().hash}`}>
              {section().title}
            </a>
          </Heading>
          {props.controls}
        </div>
        <Link
          to={props.archive ? "/@{$username}" : section().route}
          params={{ username: props.username }}
          search={{ period: props.period }}
          hash={props.section === "posts" ? section().hash : undefined}
          resetScroll={false}
          viewTransition={viewTransition(`${props.section}-archive`)}
          class={buttonVariants({ variant: "link" })}
        >
          {props.archive ? (
            <>
              <span aria-hidden="true">←</span> Retour à l’aperçu
            </>
          ) : (
            <>
              {section().seeAll} <span aria-hidden="true">→</span>
            </>
          )}
        </Link>
      </div>
      <div
        id={props.resultsId}
        data-profile-archive-results=""
        class={[
          "grid gap-4",
          props.section === "events" &&
            "-mx-2 items-start overflow-y-auto p-2 scrollbar-gutter-stable",
          props.section === "events" && !props.archive ? "h-96" : "min-h-24 content-start",
        ]}
      >
        {props.children}
      </div>
    </section>
  );
}

export function ProfileArchivePagination(
  props: ArchiveNavigationProps & { page: number; hasNext: boolean },
) {
  const section = () => archiveSections[props.section];
  const links = createMemo(() => paginationLinks(props.page, props.hasNext));

  return (
    <Show when={links().previous || links().next}>
      <nav aria-label={section().paginationLabel} class="flex flex-wrap items-center gap-3">
        <Show when={links().previous}>
          {(previous) => (
            <Link
              to={section().route}
              params={{ username: props.username }}
              search={{ ...previous(), period: props.period }}
              hash={section().hash}
              class={buttonVariants({ variant: "outline" })}
            >
              <span aria-hidden="true">←</span> Précédent
            </Link>
          )}
        </Show>
        <span class="text-sm text-muted-foreground">Page {props.page}</span>
        <Show when={links().next}>
          {(next) => (
            <Link
              to={section().route}
              params={{ username: props.username }}
              search={{ ...next(), period: props.period }}
              hash={section().hash}
              class={buttonVariants({ variant: "outline" })}
            >
              Suivant <span aria-hidden="true">→</span>
            </Link>
          )}
        </Show>
      </nav>
    </Show>
  );
}

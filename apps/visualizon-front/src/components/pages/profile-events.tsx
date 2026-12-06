import type { GroupEventPeriod } from "@libs/mobilizon/profile";
import { buttonVariants } from "@libs/ui/components/button";
import { EventCard, EventCardGallery } from "@libs/ui/components/event-card";
import { Heading } from "@libs/ui/components/heading";
import { Link, useHydrated } from "@tanstack/solid-router";
import { For, Show, type ParentProps } from "solid-js";
import type { PublicProfileEvent } from "../../lib/profile/event-cards";
import "./profile-events.css";

const periods = [
  { value: "upcoming", label: "À venir" },
  { value: "past", label: "Passés" },
] as const;

export function ProfileEventsSection(
  props: ParentProps<{ username: string; archive: boolean; period: GroupEventPeriod }>,
) {
  const hydrated = useHydrated();
  // Without typed transitions the router falls back to fading the whole page.
  const viewTransition = (type: "profile-events" | "profile-archive") => {
    if (
      !hydrated() ||
      !window.CSS?.supports("selector(:active-view-transition-type(profile-events))")
    ) {
      return false;
    }
    if (
      type === "profile-archive" &&
      (!CSS.supports("view-transition-name", "match-element") ||
        !CSS.supports("selector(::view-transition-new(.profile-archive-card))"))
    ) {
      return false;
    }
    return {
      types: () => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? false : [type]),
    };
  };

  return (
    <section aria-labelledby="evenements" class="grid min-w-0 max-w-[59rem] gap-4">
      <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Heading level={2} id="evenements">
            <a class="text-inherit hover:underline" href="#evenements">
              Événements
            </a>
          </Heading>
          <nav
            aria-label="Période des événements"
            class="inline-flex items-center gap-0.5 rounded-full border border-border bg-muted p-0.5"
          >
            <For each={periods}>
              {(period) => (
                <Link
                  to={props.archive ? "/@{$username}/events" : "/@{$username}"}
                  params={{ username: props.username }}
                  search={{ period: period.value }}
                  activeOptions={{ exact: true, explicitUndefined: true }}
                  aria-current={props.period === period.value ? "true" : undefined}
                  aria-controls="profile-event-results"
                  disabled={!hydrated()}
                  preload="intent"
                  resetScroll={false}
                  viewTransition={viewTransition("profile-events")}
                  class="relative isolate inline-flex min-h-9 items-center rounded-full px-3 text-sm font-semibold whitespace-nowrap text-muted-foreground no-underline outline-ring outline-offset-2 hover:text-foreground focus-visible:outline-2 aria-[current]:text-primary-foreground"
                >
                  {props.period === period.value && (
                    <span
                      aria-hidden="true"
                      class="profile-period-indicator pointer-events-none absolute inset-0 -z-10 rounded-full bg-primary shadow-sm"
                    />
                  )}
                  <span data-profile-period-label={period.value}>{period.label}</span>
                </Link>
              )}
            </For>
          </nav>
        </div>
        <Link
          to={props.archive ? "/@{$username}" : "/@{$username}/events"}
          params={{ username: props.username }}
          search={{ period: props.period }}
          disabled={!hydrated()}
          resetScroll={false}
          viewTransition={viewTransition("profile-archive")}
          class={buttonVariants({ variant: "link" })}
        >
          {props.archive ? (
            <>
              <span aria-hidden="true">←</span> Retour à l’aperçu
            </>
          ) : (
            <>
              Voir tous les événements <span aria-hidden="true">→</span>
            </>
          )}
        </Link>
      </div>
      <div id="profile-event-results" class="grid min-h-24 content-start gap-4">
        {props.children}
      </div>
    </section>
  );
}

export function ProfileEventResults(props: {
  events: PublicProfileEvent[] | undefined;
  period: GroupEventPeriod;
  page?: number;
  previewCount?: number;
}) {
  const archiveAnimationSteps = (index: number) => {
    const previewCount = props.previewCount;
    if (previewCount === undefined || index < previewCount) return {};

    const stepAt = (position: number) => Math.min(2, Math.floor((position - previewCount) / 3));
    const entryStep = stepAt(index);
    const lastStep = stepAt((props.events?.length ?? 0) - 1);
    return {
      "data-archive-event-entry": entryStep,
      "data-archive-event-exit": lastStep - entryStep,
    };
  };

  return (
    <Show
      when={props.events?.length}
      fallback={
        <p class="rounded-md border border-border bg-surface px-4 py-4 text-sm text-muted-foreground">
          {props.events === undefined
            ? "Impossible de charger les événements pour le moment."
            : (props.page ?? 1) > 1
              ? "Aucun événement sur cette page."
              : props.period === "past"
                ? "Aucun événement passé."
                : "Aucun événement à venir."}
        </p>
      }
    >
      <EventCardGallery>
        <For each={props.events}>
          {(event, index) => (
            <EventCard
              {...event}
              link={(linkProps) => (
                <Link
                  {...linkProps}
                  to="/events/$uuid"
                  params={{ uuid: event.uuid }}
                  preload="intent"
                  {...archiveAnimationSteps(index())}
                />
              )}
            />
          )}
        </For>
      </EventCardGallery>
    </Show>
  );
}

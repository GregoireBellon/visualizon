import type { GroupEventPeriod } from "@libs/mobilizon/profile";
import { EventCard, EventCardGallery } from "@libs/ui/components/event-card";
import { Link, useHydrated } from "@tanstack/solid-router";
import { For, Show, type ParentProps } from "solid-js";
import type { PublicProfileEvent } from "../../lib/profile/event-cards";
import { ProfileArchiveSection } from "./profile-archive";
import { archiveCardTransition, useProfileViewTransition } from "./profile-transitions";

const periods = [
  { value: "upcoming", label: "À venir" },
  { value: "past", label: "Passés" },
] as const;
const eventResultsId = "profile-event-results";

export function ProfileEventsSection(
  props: ParentProps<{ username: string; archive: boolean; period: GroupEventPeriod }>,
) {
  const hydrated = useHydrated();
  const viewTransition = useProfileViewTransition();

  return (
    <ProfileArchiveSection
      section="events"
      username={props.username}
      period={props.period}
      archive={props.archive}
      resultsId={eventResultsId}
      controls={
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
                aria-controls={eventResultsId}
                disabled={!hydrated()}
                preload="intent"
                resetScroll={false}
                viewTransition={viewTransition("event-period")}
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
      }
    >
      {props.children}
    </ProfileArchiveSection>
  );
}

export function ProfileEventResults(props: {
  events: PublicProfileEvent[] | undefined;
  period: GroupEventPeriod;
  page?: number;
  previewCount?: number;
}) {
  const count = () => props.events?.length ?? 0;
  const previewCount = () => (props.page === undefined ? count() : props.previewCount);

  return (
    <Show
      when={props.events?.length}
      fallback={
        <p class="grid min-h-24 place-items-center self-stretch rounded-md border border-border bg-surface p-4 text-center text-sm text-muted-foreground">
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
                  {...archiveCardTransition(index(), count(), previewCount())}
                />
              )}
            />
          )}
        </For>
      </EventCardGallery>
    </Show>
  );
}

import { Card } from "#components/card";
import { Picture } from "#components/picture";
import { cn } from "#lib/utils";
import { createUniqueId, type Component, type ParentProps } from "solid-js";
import "../styles/event-card.css";

const ticketColors = {
  lilac: {
    "--ticket-surface": "var(--lilac)",
    "--ticket-foreground": "var(--lilac-foreground)",
    "--ticket-border": "var(--lilac-border)",
  },
  apricot: {
    "--ticket-surface": "var(--primary)",
    "--ticket-foreground": "var(--primary-foreground)",
    "--ticket-border": "var(--link)",
  },
  celadon: {
    "--ticket-surface": "var(--celadon)",
    "--ticket-foreground": "var(--celadon-foreground)",
    "--ticket-border": "var(--celadon-border)",
  },
  strawberry: {
    "--ticket-surface": "var(--strawberry)",
    "--ticket-foreground": "var(--strawberry-foreground)",
    "--ticket-border": "var(--strawberry-border)",
  },
  "butter-yellow": {
    "--ticket-surface": "var(--butter-yellow)",
    "--ticket-foreground": "var(--butter-yellow-foreground)",
    "--ticket-border": "var(--butter-yellow-border)",
  },
  "sky-blue": {
    "--ticket-surface": "var(--sky-blue)",
    "--ticket-foreground": "var(--sky-blue-foreground)",
    "--ticket-border": "var(--sky-blue-border)",
  },
};

export type EventCardProps = {
  title: string;
  link: Component<ParentProps<{ class: string }>>;
  date: { datetime: string; day: string; monthYear: string; time: string };
  city?: string;
  cover?: string | null;
  completed?: boolean;
  color?: keyof typeof ticketColors;
};

// Both sides of the tear use the same path, offset to leave a transparent gap.
const tearEdge =
  "M 0 0 L 3 -.9 7 1.8 11 1.08 14 -2.4 18 -.6 20 2.1 25 .6 29 -1.8 34 -.72 37 2.28 43 .72 47 -2.1 53 1.32 58 2.4 61 -.84 66 -2.28 70 1.38 75 .36 79 -1.92 84 1.8 88 .6 93 -2.16 97 1.38 100 0";

function EventCardTear() {
  const clip = `event-card-tear-${createUniqueId()}`;
  const top = `${clip}-top`;
  const bottom = `${clip}-bottom`;

  return (
    <svg
      aria-hidden="true"
      class="event-card__tear relative block w-full"
      viewBox="0 -1 100 18"
      preserveAspectRatio="none"
    >
      <defs>
        <path
          id={top}
          d={`${tearEdge} V -8 H 0 Z`}
          transform="translate(0 4.25)"
          vector-effect="non-scaling-stroke"
        />
        <path
          id={bottom}
          d={`${tearEdge} V 8 H 0 Z`}
          transform="translate(0 11.75)"
          vector-effect="non-scaling-stroke"
        />
        <clipPath id={clip}>
          <use href={`#${top}`} />
          <use href={`#${bottom}`} />
        </clipPath>
      </defs>
      {/* Keep the inside half of the 2px stroke to match the card's 1px border. */}
      <g clip-path={`url(#${clip})`} stroke="var(--ticket-border)" stroke-width="2">
        <use href={`#${top}`} fill="var(--ticket-header)" />
        <use href={`#${bottom}`} fill="var(--ticket-body)" />
      </g>
    </svg>
  );
}

export function EventCard(props: EventCardProps) {
  return (
    <article class="group/event-ticket w-full max-w-[19rem] min-w-0 rounded-md outline-ring outline-offset-3 has-[a:focus-visible]:outline-3">
      <Card
        class="event-card relative overflow-hidden rounded-md border-0 bg-transparent text-base leading-normal text-(color:--ticket-foreground) motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover/event-ticket:transform-[translate3d(0,4px,0)_rotate(1.25deg)]"
        data-completed={props.completed ? "" : undefined}
        style={ticketColors[props.color ?? "lilac"]}
      >
        <header
          class={cn(
            "event-card__header relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-[0.65rem] px-[0.85rem] py-2",
            props.completed && "pe-24",
          )}
        >
          <time
            datetime={props.date.datetime}
            class="grid min-w-[3.8rem] justify-items-center gap-[0.15rem] border-e border-dashed border-current/50 pe-[0.65rem] text-xs/[1.5] font-bold"
          >
            <strong class="font-heading text-[1.75rem]/none font-extrabold">
              {props.date.day}
            </strong>
            <span>{props.date.monthYear}</span>
          </time>
          <div class="min-h-[2lh] wrap-anywhere text-sm/[1.5]">
            <p class="font-extrabold">{props.date.time}</p>
            {props.city && <p>{props.city}</p>}
          </div>
          {props.completed && (
            <span
              lang="fr"
              class="event-card__imprint absolute end-[0.85rem] top-1/2 grid -translate-y-1/2 gap-1 border-t border-dashed border-current px-[0.15rem] pt-1 font-mono text-sm/none font-extrabold tracking-widest uppercase after:h-1"
            >
              Terminé
            </span>
          )}
        </header>
        {props.completed && <EventCardTear />}
        <div class="event-card__body">
          <Picture
            class="aspect-2/1 w-full rounded-[calc(var(--radius)-0.5rem)] object-cover object-[64%_center] [&[hidden]]:hidden"
            src={props.cover}
            alt=""
            onError={(event) => {
              event.currentTarget.hidden = true;
            }}
          />
          <h3 class="wrap-anywhere p-3 font-heading text-lg/[1.3] font-semibold">
            <props.link class="flex items-start justify-between gap-2 text-inherit no-underline after:absolute after:inset-0 group-hover/event-ticket:underline focus-visible:underline focus-visible:outline-hidden">
              {props.title}
              <span class="flex-none font-sans font-extrabold" aria-hidden="true">
                →
              </span>
            </props.link>
          </h3>
        </div>
      </Card>
    </article>
  );
}

export function EventCardGallery(props: ParentProps) {
  return (
    <div class="grid max-w-[59rem] grid-cols-[repeat(auto-fit,minmax(min(100%,max(16rem,calc((100%-2rem)/3))),1fr))] items-start gap-4">
      {props.children}
    </div>
  );
}

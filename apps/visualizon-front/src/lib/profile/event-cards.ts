import type { EventShortFragment } from "@libs/mobilizon";
import type { EventCardProps } from "@libs/ui/components/event-card";

export type PublicProfileEvent = Omit<EventCardProps, "link"> & { uuid: string };

const day = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", day: "2-digit" });
const monthYear = new Intl.DateTimeFormat("fr-FR", {
  timeZone: "Europe/Paris",
  month: "short",
  year: "numeric",
});
const time = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", timeStyle: "short" });
const colors = ["lilac", "apricot", "celadon", "strawberry", "butter-yellow", "sky-blue"] as const;

export function eventCards(events: (EventShortFragment | null)[], now: number) {
  const cards: PublicProfileEvent[] = [];

  for (const event of events) {
    if (!event?.uuid || !event.title?.trim() || !event.beginsOn || event.status === "CANCELLED") {
      continue;
    }

    const starts = Date.parse(event.beginsOn);
    if (!Number.isFinite(starts)) continue;

    cards.push({
      title: event.title.trim(),
      uuid: event.uuid,
      date: {
        datetime: event.beginsOn,
        day: day.format(starts),
        monthYear: monthYear.format(starts),
        time: time.format(starts),
      },
      city: event.physicalAddress?.locality?.trim(),
      cover: event.picture?.url,
      completed: Date.parse(event.endsOn ?? event.beginsOn) < now,
      color: colors[cards.length % colors.length],
    });
  }

  return cards;
}

import { fetchEventFull } from "@libs/mobilizon/event";
import { createFileRoute, notFound } from "@tanstack/solid-router";

export const Route = createFileRoute("/events/$uuid")({
  // Event queries bypass Apollo's cache, so keep hover preload data in the router.
  preloadStaleTime: 30_000,
  loader: async ({ params }) => {
    const event = await fetchEventFull(params.uuid);
    if (!event) throw notFound();
    return event;
  },
  head: ({ params }) => ({
    links: [
      { rel: "canonical", href: `https://mobilizon.fr/events/${encodeURIComponent(params.uuid)}` },
    ],
  }),
  component: EventRoute,
});

function EventRoute() {
  const event = Route.useLoaderData();

  return <pre>{JSON.stringify(event(), null, 2)}</pre>;
}

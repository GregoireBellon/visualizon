import { createFileRoute } from "@tanstack/solid-router";
import { fetchEventFull } from "../../lib/event/fetch";

export const Route = createFileRoute("/events/$uuid")({
  loader: ({ params }) => fetchEventFull(params.uuid),
  component: EventPage,
});

function EventPage() {
  const event = Route.useLoaderData();

  return <pre>{JSON.stringify(event(), null, 2)}</pre>;
}

import { createFileRoute } from "@tanstack/solid-router";
import { fetchProfileFull } from "../lib/profile/fetch";

export const Route = createFileRoute("/@{$username}")({
  loader: ({ params }) => fetchProfileFull(params.username),
  component: ProfilePage,
});

function ProfilePage() {
  const profile = Route.useLoaderData();

  return <pre>{JSON.stringify(profile(), null, 2)}</pre>;
}

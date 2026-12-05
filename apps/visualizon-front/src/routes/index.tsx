import { Page } from "@libs/ui/components/page";
import { createFileRoute } from "@tanstack/solid-router";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://mobilizon.fr/" }],
  }),
  component: App,
});

function App() {
  return (
    <Page>
      <h1>So, that's a start</h1>
    </Page>
  );
}

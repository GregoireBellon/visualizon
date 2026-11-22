import { createFileRoute } from "@tanstack/solid-router";
import { createSignal } from "solid-js";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <>
      <h1>So, that's a start</h1>
    </>
  );
}

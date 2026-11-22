import { notFound } from "@tanstack/solid-router";
import { apolloClient } from "../apollo";
import { FetchEventFullDocument } from "../generated/operations";
import type { FetchEventFullQuery } from "../generated/operations";

export type EventFull = NonNullable<FetchEventFullQuery["event"]>;

export async function fetchEventFull(uuid: string): Promise<EventFull> {
  const { data } = await apolloClient.query({
    query: FetchEventFullDocument,
    variables: { uuid },
  });

  if (!data?.event) {
    throw notFound();
  }

  return data.event;
}

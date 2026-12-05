import { apolloClient, ignoreMobilizonNotFound } from "../apollo";
import { FetchEventFullDocument, type FetchEventFullQuery } from "../generated/operations";

export type EventData = NonNullable<FetchEventFullQuery["event"]>;

export async function fetchEventFull(uuid: string): Promise<EventData | null> {
  const result = await apolloClient
    .query({ query: FetchEventFullDocument, variables: { uuid } })
    .catch(ignoreMobilizonNotFound);
  return result?.data?.event ?? null;
}

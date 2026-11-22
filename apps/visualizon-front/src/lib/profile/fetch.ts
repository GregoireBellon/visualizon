import { notFound } from "@tanstack/solid-router";
import { apolloClient } from "../apollo";
import { FetchProfileFullDocument } from "../generated/operations";
import type { FetchProfileFullQuery } from "../generated/operations";

export type ProfileFull = NonNullable<FetchProfileFullQuery["group"]>;

export async function fetchProfileFull(username: string): Promise<ProfileFull> {
  const { data } = await apolloClient.query({
    query: FetchProfileFullDocument,
    variables: { username },
  });

  if (!data?.group) {
    throw notFound();
  }

  return data.group;
}

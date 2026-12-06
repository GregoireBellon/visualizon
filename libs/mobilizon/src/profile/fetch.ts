import { Group, Link, Object as ActivityObject, Person, type Image } from "@fedify/vocab";
import { apolloClient } from "../apollo";
import {
  FetchGroupEventPageDocument,
  FetchGroupPostPageDocument,
  FetchProfileFullDocument,
} from "../generated/operations";
import { mobilizonProfileHref, type GroupEventPeriod, type ProfileData } from "./profile";

function profilePicture(image: Image | null): ProfileData["avatar"] {
  const url = image?.url instanceof Link ? image.url.href : image?.url;
  if (!url || (url.protocol !== "https:" && url.protocol !== "http:")) return null;

  return {
    url: url.href,
    name: image?.name?.toString(),
    metadata: { width: image?.width, height: image?.height },
  };
}

export async function fetchPublicProfile(username: string): Promise<ProfileData | null> {
  const response = await fetch(mobilizonProfileHref(username), {
    headers: { Accept: "application/activity+json" },
    redirect: "error",
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Profile request failed (${response.status})`);

  const actor = await ActivityObject.fromJsonLd(await response.json());
  if (!(actor instanceof Group || actor instanceof Person)) return null;

  const [icon, image] = await Promise.all([
    actor.getIcon({ suppressError: true }),
    actor.getImage({ suppressError: true }),
  ]);
  const host = actor.id?.host;

  return {
    type: actor instanceof Group ? "GROUP" : "PERSON",
    preferredUsername: actor.preferredUsername?.toString() ?? null,
    name: actor.name?.toString() ?? null,
    summary: actor.summary?.toString() ?? null,
    domain: host && host !== "mobilizon.fr" ? host : null,
    avatar: profilePicture(icon),
    banner: profilePicture(image),
  };
}

export async function fetchPublicGroupOverview(username: string, now: number) {
  const { data } = await apolloClient.query({
    query: FetchProfileFullDocument,
    variables: {
      username,
      // Mobilizon includes the cutoff in both lists.
      before: new Date(now - 1).toISOString(),
      after: new Date(now).toISOString(),
    },
    context: { fetchOptions: { signal: AbortSignal.timeout(2500) } },
  });

  return {
    address: data?.group?.physicalAddress ?? null,
    upcoming: data?.group?.upcomingEvents?.elements ?? [],
    past: data?.group?.pastEvents?.elements ?? [],
    posts: data?.group?.posts?.elements ?? [],
  };
}

export async function fetchPublicGroupPostPage(username: string, page: number) {
  const limit = 12;
  const { data } = await apolloClient.query({
    query: FetchGroupPostPageDocument,
    variables: { username, page, limit },
    context: { fetchOptions: { signal: AbortSignal.timeout(2500) } },
  });
  const posts = data?.group?.posts;
  return {
    posts: posts?.elements ?? [],
    hasNext: page * limit < (posts?.total ?? 0),
  };
}

export async function fetchPublicGroupEventPage(
  username: string,
  period: GroupEventPeriod,
  page: number,
  now: number,
) {
  const limit = 12;
  const { data } = await apolloClient.query({
    query: FetchGroupEventPageDocument,
    variables: {
      username,
      // Match the inclusive cutoffs and sort order used in the profile preview.
      ...(period === "past"
        ? { before: new Date(now - 1).toISOString(), direction: "DESC" }
        : { after: new Date(now).toISOString(), direction: "ASC" }),
      page,
      limit,
    },
    context: { fetchOptions: { signal: AbortSignal.timeout(2500) } },
  });
  const events = data?.group?.organizedEvents;
  return {
    events: events?.elements ?? [],
    hasNext: page * limit < (events?.total ?? 0),
  };
}

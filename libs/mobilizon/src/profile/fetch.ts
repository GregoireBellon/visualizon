import { Group, Link, Object as ActivityObject, Person, type Image } from "@fedify/vocab";
import { mobilizonProfileHref, type ProfileData } from "./profile";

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

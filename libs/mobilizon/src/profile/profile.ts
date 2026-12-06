type PictureData = {
  url: string | null;
  name?: string | null;
  alt?: string | null;
  metadata?: { width?: number | null; height?: number | null } | null;
};

export type ProfileData = {
  type: "GROUP" | "PERSON";
  preferredUsername: string | null;
  name: string | null;
  summary: string | null;
  domain: string | null;
  avatar: PictureData | null;
  banner: PictureData | null;
};

export const groupEventPeriods = ["upcoming", "past"] as const;
export type GroupEventPeriod = (typeof groupEventPeriods)[number];

type Actor = Pick<ProfileData, "name" | "preferredUsername" | "domain">;
export const actorHandle = (actor: Actor) =>
  `@${actor.preferredUsername ?? ""}${actor.domain ? `@${actor.domain}` : ""}`;
export const profileHref = (actor: Actor) =>
  `/@${encodeURIComponent(`${actor.preferredUsername ?? ""}${actor.domain ? `@${actor.domain}` : ""}`)}`;
export const actorName = (actor: Actor) => actor.name || actor.preferredUsername || "";

export const mobilizonProfileHref = (username: string) =>
  `https://mobilizon.fr/@${encodeURIComponent(username)}`;

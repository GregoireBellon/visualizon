import { useHydrated } from "@tanstack/solid-router";
import "./profile-transitions.css";

const transitionTypes = {
  "event-period": ["profile-events"],
  "events-archive": ["profile-archive", "profile-events-archive"],
  "posts-archive": ["profile-archive", "profile-posts-archive"],
};

export function useProfileViewTransition() {
  const hydrated = useHydrated();

  return (transition: keyof typeof transitionTypes) => {
    // Without typed transitions the router falls back to fading the whole page.
    if (
      !hydrated() ||
      !window.CSS?.supports("selector(:active-view-transition-type(profile-events))")
    ) {
      return false;
    }
    if (
      transition !== "event-period" &&
      (!CSS.supports("view-transition-name", "match-element") ||
        !CSS.supports("selector(::view-transition-new(.profile-archive-card))"))
    ) {
      return false;
    }
    return {
      types: () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? false
          : transitionTypes[transition],
    };
  };
}

export function archiveCardTransition(index: number, count: number, previewCount?: number) {
  if (previewCount === undefined) return {};
  if (index < previewCount) return { "data-archive-preview": index };

  const step = (position: number) => Math.min(2, Math.floor(position / 3));
  return {
    "data-archive-entry": step(index - previewCount),
    "data-archive-exit": step(count - 1 - index),
  };
}

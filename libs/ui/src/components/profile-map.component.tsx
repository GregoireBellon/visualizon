import { Heading } from "#components/heading";
import { Map, MapControls, MapMarker, MarkerContent } from "#components/map";
import type { ImageSource } from "#components/picture";
import { ProfileAvatar } from "#components/profile-avatar";
import { useTheme } from "#components/theme-provider";
import type { ThemeId } from "#lib/theme";
import { cn } from "#lib/utils";
import { dynamicComponent, Show, type Component } from "solid-js";
import "../styles/profile-map.css";

type ProfileMapProps = {
  coordinates?: [longitude: number, latitude: number];
  address?: string;
  name: string;
  avatar?: Omit<ImageSource, "alt">;
  frameClass?: string;
};

function WelcomeProfileMap(props: ProfileMapProps) {
  return (
    <Show when={props.coordinates} keyed>
      {(coordinates) => (
        <section aria-labelledby="localisation" class="grid min-w-0 gap-2">
          <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <Heading level={2} id="localisation">
              <a class="text-inherit hover:underline" href="#localisation">
                Localisation
              </a>
            </Heading>
            <Show when={props.address}>
              <address class="min-w-0 wrap-anywhere text-sm text-muted-foreground not-italic">
                {props.address}
              </address>
            </Show>
          </div>
          <div
            class={cn(
              "profile-map-paper relative isolate mx-1 px-2 pt-2 pb-3 sm:px-3 sm:pt-3 sm:pb-4",
              props.frameClass,
            )}
          >
            <Map
              class="h-96 rounded-none border-0 sm:h-120"
              center={coordinates}
              zoom={16}
              pitch={25}
              cooperativeGestures
              locale={{ "Map.Title": "Carte du lieu" }}
            >
              <MapControls position="top-right" showCompass showFullscreen />
              <MapMarker
                longitude={coordinates[0]}
                latitude={coordinates[1]}
                anchor="bottom"
                className="pointer-events-none"
              >
                <MarkerContent>
                  <div class="relative h-15 w-10.5" aria-hidden="true">
                    <svg
                      viewBox="0 0 42 60"
                      class="size-full fill-background stroke-input drop-shadow-sm"
                    >
                      <path d="M21 1C10 1 1 10 1 21c0 7 3 12 8 17 6 6 10 13 12 21 2-8 6-15 12-21 5-5 8-10 8-17C41 10 32 1 21 1Z" />
                    </svg>
                    <div class="absolute top-1.5 left-1.5 grid size-7.5 place-items-center overflow-hidden rounded-full bg-muted">
                      <ProfileAvatar variant="map-pin" name={props.name} image={props.avatar} />
                    </div>
                  </div>
                </MarkerContent>
              </MapMarker>
            </Map>
          </div>
        </section>
      )}
    </Show>
  );
}

const profileMaps = {
  welcome: WelcomeProfileMap,
} satisfies Record<ThemeId, Component<ProfileMapProps>>;

export function ProfileMap(props: ProfileMapProps) {
  const theme = useTheme();
  const ThemedProfileMap = dynamicComponent(() => profileMaps[theme()]);
  return <ThemedProfileMap {...props} />;
}

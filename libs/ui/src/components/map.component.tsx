import { cn } from "#lib/utils";
import { Portal } from "@solidjs/web";
import type {
  ControlPosition,
  IControl,
  Map as MapLibreMap,
  MapOptions,
  Marker,
  MarkerOptions,
} from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import {
  createContext,
  createEffect,
  createSignal,
  omit,
  onSettled,
  Show,
  useContext,
  type ParentProps,
} from "solid-js";
import mapStyleLicenseUrl from "../assets/maptiler-basic/LICENSE.txt?url&no-inline";
import mapStyleUrl from "../assets/maptiler-basic/style.json?url";

type MapContextValue = {
  map: MapLibreMap;
  mapLib: typeof import("maplibre-gl");
  readonly isLoaded: boolean;
};

const MapContext = createContext<MapContextValue>();
const MarkerContext = createContext<HTMLElement>();

export function useMap() {
  const context = useContext(MapContext);
  if (!context) throw new Error("useMap must be used within a Map");
  return context;
}

export type MapProps = ParentProps<
  Omit<MapOptions, "container" | "style"> & {
    class?: string;
    loading?: boolean;
  }
>;

export function Map(props: MapProps) {
  let container!: HTMLDivElement;
  const [unavailable, setUnavailable] = createSignal(false);
  const [isLoaded, setIsLoaded] = createSignal(false);
  const [context, setContext] = createSignal<MapContextValue>();

  onSettled(() => {
    let disposed = false;
    let map: MapLibreMap | undefined;

    Promise.all([import("maplibre-gl"), import("maplibre-gl/dist/maplibre-gl.css")])
      .then(([mapLib]) => {
        if (disposed) return;

        mapLib.setWorkerUrl(workerUrl);
        const instance = new mapLib.Map({
          center: [0, 20],
          zoom: 1,
          bearing: 0,
          canvasContextAttributes: { antialias: true },
          attributionControl: {
            compact: false,
            customAttribution: `Style: <a href="${mapStyleLicenseUrl}">MapTiler Basic</a>`,
          },
          ...omit(props, "class", "children", "loading"),
          container,
          style: mapStyleUrl,
        });
        map = instance;
        instance.once("load", () => setIsLoaded(true));
        setContext({
          map: instance,
          mapLib,
          get isLoaded() {
            return isLoaded();
          },
        });
      })
      .catch(() => {
        if (!disposed) setUnavailable(true);
      });

    return () => {
      disposed = true;
      map?.remove();
    };
  });

  return (
    <div
      data-slot="map"
      class={cn(
        "relative grid h-full min-h-64 w-full overflow-hidden rounded-lg border bg-muted",
        props.class,
      )}
    >
      <Show
        when={!unavailable()}
        fallback={
          <div
            role="status"
            class="absolute inset-0 grid place-items-center text-sm text-muted-foreground"
          >
            Map unavailable.
          </div>
        }
      >
        <div ref={container} />
        <Show when={!context() || props.loading}>
          <div
            role="status"
            class="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-background/50 text-sm text-muted-foreground"
          >
            Loading map…
          </div>
        </Show>
      </Show>
      <Show when={context()} keyed>
        {(value) => <MapContext value={value}>{props.children}</MapContext>}
      </Show>
    </div>
  );
}

type MapControlsProps = {
  position?: ControlPosition;
  showZoom?: boolean;
  showCompass?: boolean;
  showFullscreen?: boolean;
};

export function MapControls(props: MapControlsProps) {
  const { map, mapLib } = useMap();

  createEffect(
    () => ({
      position: props.position ?? "bottom-right",
      showZoom: props.showZoom ?? true,
      showCompass: props.showCompass ?? false,
      showFullscreen: props.showFullscreen ?? false,
    }),
    ({ position, showZoom, showCompass, showFullscreen }) => {
      const controls: IControl[] = [];
      if (showZoom || showCompass) {
        controls.push(
          new mapLib.NavigationControl({ showZoom, showCompass, visualizePitch: true }),
        );
      }
      if (showFullscreen) controls.push(new mapLib.FullscreenControl());

      for (const control of controls) map.addControl(control, position);
      return () => {
        for (const control of controls) {
          if (map.hasControl(control)) map.removeControl(control);
        }
      };
    },
  );

  return null;
}

type MapMarkerProps = ParentProps<
  Omit<MarkerOptions, "element"> & {
    longitude: number;
    latitude: number;
  }
>;

export function MapMarker(props: MapMarkerProps) {
  const { map, mapLib } = useMap();
  const [element, setElement] = createSignal<HTMLElement>();
  let marker: Marker | undefined;

  onSettled(() => {
    const mount = document.createElement("div");
    const instance = new mapLib.Marker({
      ...omit(props, "longitude", "latitude", "children"),
      element: mount,
    })
      .setLngLat([props.longitude, props.latitude])
      .addTo(map);
    marker = instance;
    setElement(mount);
    return () => instance.remove();
  });

  createEffect(
    (): [number, number] => [props.longitude, props.latitude],
    (coordinates) => {
      marker?.setLngLat(coordinates);
    },
  );

  return (
    <Show when={element()} keyed>
      {(mount) => <MarkerContext value={mount}>{props.children}</MarkerContext>}
    </Show>
  );
}

export function MarkerContent(props: ParentProps<{ class?: string }>) {
  const mount = useContext(MarkerContext);
  if (!mount) throw new Error("MarkerContent must be used within a MapMarker");

  return (
    <Portal mount={mount}>
      <div class={props.class}>
        {props.children ?? (
          <div class="size-3 rounded-full border border-white bg-sky-500 shadow" />
        )}
      </div>
    </Portal>
  );
}

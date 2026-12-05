import { useTheme } from "#components/theme-provider";
import type { ThemeId } from "#lib/theme";
import { cn } from "#lib/utils";
import type { ComponentProps } from "@solidjs/web";
import { createSignal, dynamicComponent, omit, Show, type Component } from "solid-js";

export type ImageSource = Pick<ComponentProps<"img">, "alt" | "width" | "height"> & {
  src?: string | null;
};

type PictureProps = Omit<ComponentProps<"img">, "src" | "srcset"> &
  ImageSource & {
    showPlaceholder?: boolean;
  };

type PlaceholderProps = Pick<PictureProps, "alt" | "class" | "style">;

function WelcomePicturePlaceholder(props: PlaceholderProps) {
  const alt = () => (props.alt || "").trim();
  return (
    <div
      data-slot="picture-placeholder"
      class={cn("aspect-video w-full bg-lilac", props.class)}
      style={props.style}
      role={alt() ? "img" : undefined}
      aria-label={alt() || undefined}
      aria-hidden={alt() ? undefined : "true"}
    />
  );
}

const picturePlaceholders: Partial<Record<ThemeId, Component<PlaceholderProps>>> = {
  welcome: WelcomePicturePlaceholder,
};

export function Picture(props: PictureProps) {
  const theme = useTheme();
  const resolvePlaceholder = () =>
    props.showPlaceholder ? picturePlaceholders[theme()] : undefined;
  const Placeholder = dynamicComponent(resolvePlaceholder);
  const fallback = () => <Placeholder alt={props.alt} class={props.class} style={props.style} />;

  return (
    <Show when={props.src?.trim()} keyed fallback={fallback()}>
      {(src) => {
        const [failed, setFailed] = createSignal(false);

        return (
          <Show when={!failed() || !resolvePlaceholder()} fallback={fallback()}>
            <img
              {...omit(props, "src", "alt", "onError", "showPlaceholder")}
              src={src}
              alt={props.alt ?? ""}
              onError={(event) => {
                setFailed(true);
                const handler = props.onError;
                if (typeof handler === "function") handler(event);
                else handler?.[0](handler[1], event);
              }}
            />
          </Show>
        );
      }}
    </Show>
  );
}

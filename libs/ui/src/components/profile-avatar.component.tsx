import { Picture, type ImageSource } from "#components/picture";
import "../styles/profile-card.css";

function initials(name: string) {
  const words = name.trim().split(/\s+|(?<=\p{Ll})(?=\p{Lu})/u);
  const letters =
    words.length > 1
      ? words.slice(0, 2).flatMap((word) => Array.from(word).slice(0, 1))
      : Array.from(words[0]).slice(0, 2);
  return letters.join("").toLocaleUpperCase();
}

function syncImageState(image: HTMLImageElement) {
  if (!image.complete) return;

  const loaded = image.naturalWidth > 0;
  image.hidden = !loaded;
  image.toggleAttribute("data-loaded", loaded);
}

export function ProfileAvatar(props: {
  name: string;
  image?: Omit<ImageSource, "alt">;
  variant?: "map-pin";
}) {
  return (
    <div
      class={["profile-avatar", { "profile-avatar--map-pin": props.variant === "map-pin" }]}
      aria-hidden="true"
    >
      <span>{initials(props.name)}</span>
      <Picture
        src={props.image?.src}
        width={props.image?.width}
        height={props.image?.height}
        alt=""
        ref={syncImageState}
        onError={(event) => syncImageState(event.currentTarget)}
        onLoad={(event) => syncImageState(event.currentTarget)}
      />
    </div>
  );
}

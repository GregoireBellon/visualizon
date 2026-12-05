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

export function ProfileAvatar(props: { name: string; image?: Omit<ImageSource, "alt"> }) {
  return (
    <div class="profile-avatar" aria-hidden="true">
      <span>{initials(props.name)}</span>
      <Picture
        src={props.image?.src}
        width={props.image?.width}
        height={props.image?.height}
        alt=""
        onError={(event) => {
          event.currentTarget.hidden = true;
        }}
        onLoad={(event) => {
          event.currentTarget.hidden = false;
        }}
      />
    </div>
  );
}

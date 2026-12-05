import { buttonVariants } from "#components/button";
import { Card } from "#components/card";
import { Heading } from "#components/heading";
import { Picture, type ImageSource } from "#components/picture";
import { ProfileAvatar } from "#components/profile-avatar";
import "../styles/profile-card.css";

type ProfileCardProps = {
  name: string;
  label: string;
  handle?: string;
  avatar?: Omit<ImageSource, "alt">;
  banner?: ImageSource;
  sourceHref: string;
  sourceLabel: string;
};

export function ProfileCard(props: ProfileCardProps) {
  return (
    <Card>
      <header class="profile-card__header">
        <div class="profile-card__identity">
          <ProfileAvatar name={props.name} image={props.avatar} />
          <div class="profile-card__identity-copy">
            <p class="profile-card__kind">{props.label}</p>
            <Heading level={1}>{props.name}</Heading>
            {props.handle && <p class="profile-card__handle">{props.handle}</p>}
          </div>
        </div>
        <a
          class={buttonVariants({ variant: "primary" })}
          href={props.sourceHref}
          target="_blank"
          rel="noopener"
        >
          {props.sourceLabel}
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M3 8h9m-4-4 4 4-4 4"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </a>
      </header>
      <Picture
        class="profile-card__banner"
        src={props.banner?.src}
        alt={props.banner?.alt}
        width={props.banner?.width}
        height={props.banner?.height}
      />
    </Card>
  );
}

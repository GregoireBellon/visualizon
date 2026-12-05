import { actorHandle, actorName, type ProfileData } from "@libs/mobilizon/profile";
import { Container } from "@libs/ui/components/container";
import { Page } from "@libs/ui/components/page";
import { ProfileCard } from "@libs/ui/components/profile-card";
import { RichTextSection } from "@libs/ui/components/rich-text-section";
import { useTheme } from "@libs/ui/components/theme-provider";
import type { ThemeId } from "@libs/ui/lib/theme";
import { dynamicComponent, type Component } from "solid-js";

type ProfileProps = { profile: ProfileData; sourceHref: string };

function pictureProps(picture: ProfileData["avatar"]) {
  return {
    src: picture?.url,
    alt: picture?.alt?.trim() || picture?.name?.trim() || "",
    width: picture?.metadata?.width ?? undefined,
    height: picture?.metadata?.height ?? undefined,
  };
}

function WelcomePublicProfile(props: ProfileProps) {
  return (
    <Page lang="fr">
      <Container class="grid max-w-[73.5rem] gap-8 p-8">
        <ProfileCard
          name={actorName(props.profile)}
          label={props.profile.type === "GROUP" ? "Groupe public" : "Profil public"}
          handle={props.profile.preferredUsername ? actorHandle(props.profile) : undefined}
          avatar={pictureProps(props.profile.avatar)}
          banner={pictureProps(props.profile.banner)}
          sourceHref={props.sourceHref}
          sourceLabel="Voir sur Mobilizon"
        />
        <RichTextSection
          id="about"
          title="À propos"
          html={props.profile.summary}
          contentClass="text-justify text-pretty"
        />
      </Container>
    </Page>
  );
}

const publicProfiles = {
  welcome: WelcomePublicProfile,
} satisfies Record<ThemeId, Component<ProfileProps>>;

export function PublicProfile(props: ProfileProps) {
  const theme = useTheme();
  const Profile = dynamicComponent(() => publicProfiles[theme()]);
  return <Profile {...props} />;
}

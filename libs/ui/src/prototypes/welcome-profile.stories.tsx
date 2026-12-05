import type { Meta, StoryObj } from "storybook-solidjs-vite";
import { buttonVariants } from "../components/button.component";
import { Container } from "../components/container.component";
import { Page } from "../components/page.component";
import { ProfileCard } from "../components/profile-card.component";
import { RichTextSection } from "../components/rich-text-section.component";
import { ThemeProvider } from "../components/theme-provider.component";
import { defaultColorMode, type ColorMode } from "../lib/theme";
import { cn } from "../lib/utils";
import "./welcome-profile.css";

const sourceHref = "https://mobilizon.fr/@lambdanantes";

const profile = {
  name: "LambdaNantes",
  handle: "@lambdanantes",
  summary:
    "LambdaNantes est une collection d’évènements (récurrents) qui s’intéressent à l’utilisation des langages « dit Applicatifs » (ou fonctionnels).",
  avatar: {
    src: "https://mobilizon.fr/media/0b2d9e748410540fb17c726f0cb69b86d320b53e123c93921fdff366d52c8c00.png?name=lambdanantes%27s%20avatar.png",
  },
  banner: {
    src: "https://mobilizon.fr/media/17c622b623d068d5ea1c356274bbf59ae41b542e74c0a22b2c68ea785151613b.jpg?name=lambdanantes%27s%20banner.jpg",
    alt: "Une présentation devant le public d’une rencontre LambdaNantes",
  },
};

type Options = {
  mode: ColorMode;
  showBanner: boolean;
  showAvatar: boolean;
};

const meta = {
  title: "Prototypes/Welcome/Public profile",
  args: { mode: defaultColorMode, showBanner: true, showAvatar: true },
  argTypes: {
    mode: { control: "inline-radio", options: ["light", "dark"] },
    showBanner: { control: "boolean" },
    showAvatar: { control: "boolean" },
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<Options>;

export default meta;
type Story = StoryObj<Options>;

function Identity(props: Pick<Options, "showAvatar">) {
  return (
    <div class="welcome-profile__identity">
      <div class="welcome-profile__avatar" aria-hidden="true">
        <span>LN</span>
        {props.showAvatar && (
          <img
            src={profile.avatar.src}
            alt=""
            width="800"
            height="800"
            onError={(event) => {
              event.currentTarget.hidden = true;
            }}
          />
        )}
      </div>
      <div class="welcome-profile__identity-copy">
        <p class="welcome-profile__eyebrow">Groupe public</p>
        <h1>{profile.name}</h1>
        <p class="welcome-profile__handle">{profile.handle}</p>
      </div>
    </div>
  );
}

function Banner() {
  return (
    <img
      class="welcome-profile__banner"
      src={profile.banner.src}
      alt={profile.banner.alt}
      width="1080"
      height="360"
    />
  );
}

function About() {
  return (
    <section class="welcome-profile__about" aria-labelledby="welcome-profile-about">
      <h2 id="welcome-profile-about">À propos</h2>
      <p>{profile.summary}</p>
    </section>
  );
}

function SourceLink(props: { variant: "primary" | "outline" }) {
  return (
    <a
      class={cn(
        buttonVariants({ variant: props.variant }),
        props.variant === "outline" && "text-foreground",
      )}
      href={sourceHref}
      target="_top"
    >
      Voir sur Mobilizon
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
  );
}

export const Clubhouse: Story = {
  render: (args) => (
    <ThemeProvider theme="welcome">
      <div data-theme="welcome" data-mode={args.mode}>
        <Page lang="fr">
          <Container class="grid max-w-[73.5rem] gap-8 p-8">
            <ProfileCard
              name={profile.name}
              label="Groupe public"
              handle={profile.handle}
              avatar={args.showAvatar ? profile.avatar : undefined}
              banner={args.showBanner ? profile.banner : undefined}
              sourceHref={sourceHref}
              sourceLabel="Voir sur Mobilizon"
            />
            <RichTextSection
              id="about"
              title="À propos"
              html={profile.summary}
              contentClass="text-justify text-pretty"
            />
          </Container>
        </Page>
      </div>
    </ThemeProvider>
  ),
};

export const OpenDoor: Story = {
  render: (args) => (
    <div lang="fr" data-theme="welcome" data-mode={args.mode} class="welcome-profile">
      <main class="welcome-profile__main welcome-profile--open-door">
        <div class="welcome-profile__intro">
          <Identity showAvatar={args.showAvatar} />
          <About />
          <SourceLink variant="primary" />
        </div>
        {args.showBanner && (
          <div class="welcome-profile__photo-mat">
            <Banner />
          </div>
        )}
      </main>
    </div>
  ),
};

export const CallingCard: Story = {
  render: (args) => (
    <div lang="fr" data-theme="welcome" data-mode={args.mode} class="welcome-profile">
      <main class="welcome-profile__main welcome-profile--calling-card">
        <div class="welcome-profile__card">
          <div class="welcome-profile__intro">
            <Identity showAvatar={args.showAvatar} />
            <About />
            <SourceLink variant="outline" />
          </div>
          <div class="welcome-profile__monogram" aria-hidden="true">
            <svg viewBox="0 0 240 235">
              <ellipse cx="120" cy="117" rx="106" ry="78" transform="rotate(-27 120 117)" />
              <ellipse cx="120" cy="117" rx="106" ry="78" transform="rotate(27 120 117)" />
              <text x="120" y="166" text-anchor="middle">
                λ
              </text>
              <circle cx="206" cy="56" r="13" />
              <circle cx="28" cy="165" r="8" />
            </svg>
          </div>
        </div>
        {args.showBanner && <Banner />}
      </main>
    </div>
  ),
};

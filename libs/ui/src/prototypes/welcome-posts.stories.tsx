import { For } from "solid-js";
import type { Meta, StoryObj } from "storybook-solidjs-vite";
import { Card } from "../components/card.component";
import { Heading } from "../components/heading.component";
import { Picture, type ImageSource } from "../components/picture.component";
import { defaultColorMode, type ColorMode } from "../lib/theme";
import "./welcome-posts.css";

type Post = {
  title: string;
  excerpt: string;
  date: string;
  href: string;
  picture?: ImageSource & { kind: "photo" | "poster" };
};

const groupPostsHref = "https://mobilizon.fr/@les_amis_des_sheds/p";

const posts: Post[] = [
  {
    title: "Appel à bénévoles pour notre fête de la musique du 20 juin",
    excerpt: "Le formulaire d’inscription pour donner un coup de main est en ligne.",
    date: "2026-06-16",
    href: "https://mobilizon.fr/p/Appel-a-benevoles-pour-notre-fete-de-la-musique-du-20-juin-Bzza4y74oNxygSiZHiSBih",
  },
  {
    title: "Appel à bénévoles mois de mai 2026",
    excerpt:
      "Chantier au jardin, fête de la nature et préparation d’une conférence sur l’eau : voici les prochains rendez-vous bénévoles.",
    date: "2026-05-13",
    href: "https://mobilizon.fr/p/Appel-a-benevoles-mois-de-mai-2026-UHJ5d9vT5Wpn6KJtUWuVBe",
    picture: {
      kind: "poster",
      src: "https://mobilizon.fr/media/eec159bd54dfad6769021d6ac28673fbcec386942cfb372fb9ca0345cb0e7595.jpg?name=AppelBenevolesMai.jpg",
      alt: "",
      width: 960,
      height: 960,
    },
  },
  {
    title: "Appel à bénévoles avril",
    excerpt:
      "Chantiers participatifs au jardin, chasse aux œufs et conférence : le groupe cherche des bénévoles pour les rendez-vous d’avril.",
    date: "2026-03-20",
    href: "https://mobilizon.fr/p/Appel-a-benevoles-avril-LtB2VFyZkaFrUby6Fwxwa3",
    picture: {
      kind: "poster",
      src: "https://mobilizon.fr/media/8b37dee788a0edda86991933cecbf4d749c53b9724cac27c6583c44c65443cac.jpg?name=AppelBenevolesAvril.jpg",
      alt: "",
      width: 1920,
      height: 1005,
    },
  },
  {
    title: "Conférence sur les pesticides et la transition agricole",
    excerpt:
      "L’autrice Hélène Grosbois ouvre le cycle de conférences avec des pistes pour mieux comprendre le recul de la biodiversité et agir.",
    date: "2026-01-18",
    href: "https://mobilizon.fr/p/Conference-sur-les-pesticides-et-la-transition-agricole-QPM4KmEAohmvE9SjEgYZqb",
    picture: {
      kind: "photo",
      src: "https://mobilizon.fr/media/9c15e4bf05cb530ec7ae7a4f207bd53ec1beeac1c7bce3687ce79faca722c483.jpg?name=H%C3%A9l%C3%A8neGrobois.jpg",
      alt: "Portrait d’Hélène Grosbois",
      width: 721,
      height: 721,
    },
  },
  {
    title: "Les Ami.e.s des Sheds ont besoin de vous !",
    excerpt:
      "L’association fait appel aux dons pour financer son cycle de conférences et la deuxième édition du Festival de l’Avenir.",
    date: "2025-12-19",
    href: "https://mobilizon.fr/p/Les-Ami-e-s-des-Sheds-ont-besoin-de-vous-kTDdyKW9Uy8p8uL5oCjctB",
    picture: {
      kind: "poster",
      src: "https://mobilizon.fr/media/6e1477e87534adc8a61ed3caeec8ded5ccfb5e9b2117a716642850cc9af2fd5c.jpg?name=AppelaDonsFormatVertical.jpg",
      alt: "Affiche de l’appel aux dons, avec des bénévoles à vélo au milieu des plantes",
      width: 720,
      height: 900,
    },
  },
];

const publicationDate = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "long",
  timeZone: "UTC",
});

const concepts = {
  digest: "Des cartes compactes avec une vignette, un titre et une date discrète.",
  journal: "Un fil à parcourir rapidement, avec une vignette quand il y en a une.",
  gallery: "Une grille qui fait la part belle aux photos et aux affiches.",
  notebook: "Un carnet de groupe où l’on lit d’abord le texte, avec le visuel en pièce jointe.",
};

type Options = {
  mode: ColorMode;
  showPictures: boolean;
};

const meta = {
  title: "Prototypes/Welcome/Posts",
  args: { mode: defaultColorMode, showPictures: true },
  argTypes: {
    mode: { control: "inline-radio", options: ["light", "dark"] },
    showPictures: { control: "boolean" },
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<Options>;

export default meta;
type Story = StoryObj<Options>;

function PostPreview(props: { post: Post; showExcerpt: boolean; showPictures: boolean }) {
  return (
    <article>
      <Card class="welcome-posts__card">
        <h2 class="welcome-posts__title">
          <a href={props.post.href} target="_top">
            {props.post.title}
          </a>
        </h2>
        {props.showExcerpt && <p class="welcome-posts__excerpt">{props.post.excerpt}</p>}
        {props.showPictures && props.post.picture && (
          <Picture
            class="welcome-posts__picture"
            data-kind={props.post.picture.kind}
            src={props.post.picture.src}
            alt={props.post.picture.alt}
            width={props.post.picture.width}
            height={props.post.picture.height}
            onError={(event) => {
              event.currentTarget.hidden = true;
            }}
          />
        )}
        <footer class="welcome-posts__footer">
          <time datetime={props.post.date}>
            Publié le {publicationDate.format(new Date(props.post.date))}
          </time>
          <span aria-hidden="true">→</span>
        </footer>
      </Card>
    </article>
  );
}

function PostsPreview(props: Options & { concept: keyof typeof concepts }) {
  return (
    <div lang="fr" data-theme="welcome" data-mode={props.mode} class="welcome-posts">
      <main class="welcome-posts__main" data-concept={props.concept}>
        <header class="welcome-posts__header">
          <a href={groupPostsHref} target="_top">
            Les Ami.e.s des Sheds
          </a>
          <Heading level={1}>Publications</Heading>
          <p>{concepts[props.concept]}</p>
        </header>
        <div class="welcome-posts__list">
          <For each={posts}>
            {(post) => (
              <PostPreview
                post={post}
                showExcerpt={props.concept !== "digest"}
                showPictures={props.showPictures}
              />
            )}
          </For>
        </div>
      </main>
    </div>
  );
}

export const Digest: Story = {
  render: (args) => (
    <PostsPreview concept="digest" mode={args.mode} showPictures={args.showPictures} />
  ),
};

export const Journal: Story = {
  render: (args) => (
    <PostsPreview concept="journal" mode={args.mode} showPictures={args.showPictures} />
  ),
};

export const Gallery: Story = {
  render: (args) => (
    <PostsPreview concept="gallery" mode={args.mode} showPictures={args.showPictures} />
  ),
};

export const Notebook: Story = {
  render: (args) => (
    <PostsPreview concept="notebook" mode={args.mode} showPictures={args.showPictures} />
  ),
};

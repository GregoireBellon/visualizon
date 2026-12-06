import type { Meta, StoryObj } from "storybook-solidjs-vite";

import { Map, MapControls } from "./map.component";
import { ProfileMap } from "./profile-map.component";

const meta = {
  title: "ui/general/Map",
  component: Map,
  tags: ["autodocs"],
  argTypes: {
    center: { control: false },
    zoom: { control: false },
    pitch: { control: false },
    locale: { control: false },
  },
  render: (args) => (
    <div class="h-[420px] p-4">
      <Map {...args}>
        <MapControls position="top-right" showCompass showFullscreen />
      </Map>
    </div>
  ),
} satisfies Meta<typeof Map>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    center: [2.3522, 48.8566],
    zoom: 11,
    locale: { "Map.Title": "Map of Paris" },
  },
};

export const Buildings3D: Story = {
  name: "3D Buildings",
  args: {
    center: [-74.0066, 40.7135],
    zoom: 16,
    pitch: 55,
    locale: { "Map.Title": "3D map of Lower Manhattan" },
  },
};

export const ProfilePin: Story = {
  render: () => (
    <div class="p-4">
      <ProfileMap
        coordinates={[-1.575386, 47.209331]}
        address="2 Place Louis Daubenton, 44100 Nantes, France"
        name="LambdaNantes"
        avatar={{
          src: "https://mobilizon.fr/media/0b2d9e748410540fb17c726f0cb69b86d320b53e123c93921fdff366d52c8c00.png?name=lambdanantes%27s%20avatar.png",
        }}
      />
    </div>
  ),
};

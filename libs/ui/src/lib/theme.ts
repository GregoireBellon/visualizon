export const themes = ["welcome"] as const;

export type ThemeId = (typeof themes)[number];

export type ColorMode = "light" | "dark";
export const defaultColorMode: ColorMode = "light";

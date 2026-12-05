import { type ThemeId } from "#lib/theme";
import { createContext, useContext, type ParentProps } from "solid-js";

export const defaultTheme: ThemeId = "welcome";
const ThemeContext = createContext<(() => ThemeId) | null>(null);

export function useTheme() {
  return useContext(ThemeContext) ?? (() => defaultTheme);
}

export function ThemeProvider(props: ParentProps<{ theme?: ThemeId }>) {
  const inheritedTheme = useTheme();
  return (
    <ThemeContext value={() => props.theme ?? inheritedTheme()}>
      {props.children}
    </ThemeContext>
  );
}

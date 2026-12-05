import { ThemeProvider, useTheme } from "@libs/ui/components/theme-provider";
import { defaultColorMode } from "@libs/ui/lib/theme";
import { HeadContent, Outlet, Scripts, createRootRouteWithContext } from "@tanstack/solid-router";
import { TanStackRouterDevtools } from "@tanstack/solid-router-devtools";
import { Loading } from "solid-js";
import "@libs/ui/globals.css";

export const Route = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
    ],
  }),
  shellComponent: RootComponent,
});

function RootComponent() {
  return (
    <ThemeProvider theme="welcome">
      <Document />
    </ThemeProvider>
  );
}

function Document() {
  const theme = useTheme();

  return (
    <html lang="en" data-theme={theme()} data-mode={defaultColorMode}>
      <head>
        <HeadContent />
      </head>
      <body>
        <Loading>
          <Outlet />
        </Loading>
        {import.meta.env.DEV && <TanStackRouterDevtools />}
        <Scripts />
      </body>
    </html>
  );
}

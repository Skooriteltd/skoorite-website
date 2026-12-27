import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { WhatsAppWidget } from "@/components/site/whatsapp-widget";
import { NotFound, SiteShell } from "@/components/site/chrome";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Skoorite — automation, AI and custom software in Lagos" },
      {
        name: "description",
        content:
          "Skoorite in Lagos helps organisations automate routine work, apply AI to defined tasks and build software. Explore our services and products.",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "author", content: "Skoorite Limited" },
      { property: "og:site_name", content: "Skoorite" },
      { property: "og:locale", content: "en_NG" },
      { name: "theme-color", content: "#6b0b7c" },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500..700;1,9..144,500..700&family=Nunito:ital,wght@0,400..800;1,500..700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "alternate", type: "text/plain", href: "/llms.txt", title: "Skoorite for answer engines" },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <SiteShell>
            <Outlet />
          </SiteShell>
          <WhatsAppWidget />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}

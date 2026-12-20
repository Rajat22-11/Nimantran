import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL, STUDIO } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${STUDIO.name} · ${STUDIO.tagline}`, template: `%s · ${STUDIO.name}` },
  description: "Full-screen, animated wedding and event invites that play like a short film. Personalised with your story, shared as one link.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

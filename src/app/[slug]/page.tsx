import fs from "node:fs";
import path from "node:path";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import Player from "@/engine/Player";
import { getInvite, loadInvites } from "@/lib/content";
import { getTemplate } from "@/templates";
import { fontSets } from "@/fonts";
import "@/engine/player.css";
import "@/scenes/scenes.css";
import "@/templates/royal-cinematic/theme.css";
import "@/templates/pastel-lullaby/theme.css";
import "@/templates/reel-styles/theme.css";
import { artLow, reelPalette, reelVars } from "@/templates/reel-styles/vars";

export const dynamicParams = false;

export function generateStaticParams() {
  return loadInvites().map((i) => ({ slug: i.slug }));
}

const THEME_COLOR: Record<string, string> = { rajputana: "#2a0610", lake: "#04201c", blush: "#f6c6d8", mint: "#bfe9da" };

export async function generateViewport({ params }: PageProps<"/[slug]">): Promise<Viewport> {
  const inv = getInvite((await params).slug);
  const reel = inv?.template === "reel-styles" ? reelPalette(inv.palette) : undefined;
  return { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: reel?.bg ?? THEME_COLOR[inv?.palette ?? ""] ?? "#000000" };
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const inv = getInvite(slug);
  if (!inv) return {};
  const og = `/og/${slug}.jpg`;
  const hasOg = fs.existsSync(path.join(process.cwd(), "public", og));
  return {
    title: { absolute: inv.title },
    description: inv.description,
    robots: inv.sample ? undefined : { index: false, follow: false },
    alternates: { canonical: `/${slug}/` },
    openGraph: { title: inv.title, description: inv.description, type: "website", url: `/${slug}/`, images: hasOg ? [{ url: og, width: 1200, height: 630 }] : undefined },
    twitter: { card: hasOg ? "summary_large_image" : "summary" },
  };
}

export default async function InvitePage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const inv = getInvite(slug);
  if (!inv) notFound();
  const t = getTemplate(inv.template)!;
  const reel = inv.template === "reel-styles" ? reelPalette(inv.palette) : undefined;
  const dir = reel ? `/styles/${reel.key}/` : "";
  return (
    <main
      className={`invite ${t.fonts.map((f) => fontSets[f]).join(" ")}`}
      data-template={inv.template}
      data-palette={inv.palette}
      data-tone={reel ? (reel.light ? "light" : "dark") : undefined}
      data-art-low={reel && artLow(reel) ? "" : undefined}
      style={reel ? reelVars(inv.palette) : undefined}
      lang={inv.lang}
    >
      {/* the gate waits for its artwork (Player.tsx): fetch it alongside the fonts */}
      {reel &&
        (["p", "l"] as const).flatMap((o) =>
          ["bg", "orn"].map((l) => (
            <link key={l + o} rel="preload" as="image" href={`${dir}${l}-${o}.webp`} media={o === "p" ? "(max-aspect-ratio: 1/1)" : "(min-aspect-ratio: 1/1)"} fetchPriority="high" />
          )),
        )}
      <noscript>
        <style>{".invite #stage{opacity:1!important}.invite:after{display:none!important}"}</style>
      </noscript>
      <Player invite={inv} />
    </main>
  );
}

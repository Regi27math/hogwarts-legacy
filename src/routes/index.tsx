import { createFileRoute } from "@tanstack/react-router";

import heroMobile from "@/assets/hero-mobile.webp";
import heroWide from "@/assets/hero-wide.webp";
import { Album } from "@/components/site/Album";
import { AreaMap } from "@/components/site/AreaMap";
import { Hero } from "@/components/site/Hero";
import { Houses } from "@/components/site/Houses";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Story } from "@/components/site/Story";

const TITLE = "Hogwarts Legacy — ваша история начинается на пятом курсе";
const DESCRIPTION =
  "Фан-путеводитель по Hogwarts Legacy на русском: завязка без спойлеров, карта Хогвартса, Хогсмида и Запретного леса, четыре факультета и альбом иллюстраций.";

// No og:image here: bundled assets resolve to relative URLs, which social cards cannot use.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", as: "image", href: heroWide, media: "(min-aspect-ratio: 1001/1000)", fetchPriority: "high" },
      { rel: "preload", as: "image", href: heroMobile, media: "(max-aspect-ratio: 1/1)", fetchPriority: "high" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <main>
        <Hero />
        <Story />
        <AreaMap />
        <Houses />
        <Album />
      </main>
      <SiteFooter />
    </>
  );
}

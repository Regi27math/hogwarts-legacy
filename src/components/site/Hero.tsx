import { ChevronDown, Compass } from "lucide-react";

import heroMobile from "@/assets/hero-mobile.webp";
import heroWide from "@/assets/hero-wide.webp";

import { SiteNav } from "./SiteNav";

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[max(600px,100svh)] flex-col overflow-hidden bg-night">
      <picture>
        <source media="(max-aspect-ratio: 1/1)" srcSet={heroMobile} width={1024} height={1536} />
        <img
          src={heroWide}
          width={2048}
          height={1152}
          alt="Хогвартс со шпилями и мостом на скале над Чёрным озером в закатных сумерках; на переднем плане ученик в мантии со светящейся палочкой"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-right portrait:object-center"
        />
      </picture>

      {/* Quiet dark space for the live text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-night/90 via-night/35 to-transparent portrait:bg-linear-to-b portrait:from-night/85 portrait:via-transparent portrait:to-transparent"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-linear-to-t from-night via-night/60 to-transparent" />

      <SiteNav />

      <div className="mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-center px-5 pt-24 pb-24 sm:px-8 lg:px-14 portrait:justify-between portrait:pt-28">
        <div className="w-full min-w-0">
          <h1
            lang="en"
            className="font-display text-[min(12vw,4.5rem)] leading-[1.05] font-medium tracking-[0.045em] uppercase text-[#f3dc9d] landscape:text-[min(6.9vw,6.75rem)]"
          >
            Hogwarts
            <span className="block text-[#e1bf7c]">Legacy</span>
          </h1>
          <p className="mt-6 max-w-md font-heading text-[1.6rem] leading-snug text-parchment italic sm:text-3xl">
            Ваша история начинается на пятом курсе
          </p>
        </div>

        <div className="mt-10 portrait:mt-0">
          <a
            href="#map"
            className="inline-flex min-h-13 items-center gap-3 bg-gold px-7 py-3 font-heading text-xl font-semibold tracking-wide text-night transition-colors hover:bg-gold-bright"
          >
            <Compass aria-hidden="true" className="h-5 w-5" />
            Открыть карту
          </a>
        </div>
      </div>

      <a
        href="#story"
        aria-label="К истории"
        className="absolute bottom-5 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center text-gold transition-colors hover:text-gold-bright"
      >
        <ChevronDown aria-hidden="true" strokeWidth={1} className="h-9 w-9" />
      </a>
    </section>
  );
}

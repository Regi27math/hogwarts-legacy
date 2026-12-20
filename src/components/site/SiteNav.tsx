import { useState } from "react";
import { ExternalLink, Menu, X } from "lucide-react";

import { Monogram } from "./Ornament";

const LINKS = [
  { href: "#story", label: "История" },
  { href: "#map", label: "Карта" },
  { href: "#houses", label: "Факультеты" },
  { href: "#album", label: "Галерея" },
] as const;

export const STEAM_URL = "https://store.steampowered.com/app/990080/Hogwarts_Legacy/";

const linkClass =
  "font-heading text-xl tracking-wide text-parchment/90 underline-offset-8 transition-colors hover:text-gold-bright hover:underline";

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav
        aria-label="Основная навигация"
        className="mx-auto flex max-w-[1500px] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-14"
      >
        <a href="#top" aria-label="Hogwarts Legacy — к началу страницы" className="shrink-0">
          <Monogram />
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={STEAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-gold/70 pb-0.5 font-heading text-xl tracking-wide text-gold transition-colors hover:border-gold-bright hover:text-gold-bright"
            >
              В Steam
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only">(откроется в новой вкладке)</span>
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="inline-flex h-12 w-12 items-center justify-center text-gold md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" className="h-7 w-7" /> : <Menu aria-hidden="true" className="h-7 w-7" />}
        </button>
      </nav>

      <div aria-hidden="true" className="mx-5 h-px bg-linear-to-r from-transparent via-gold/40 to-transparent sm:mx-8 lg:mx-14" />

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-b border-gold/30 bg-night/95 px-5 pt-2 pb-6 backdrop-blur-sm md:hidden"
      >
        <ul className="flex flex-col">
          {LINKS.map((link) => (
            <li key={link.href} className="border-b border-gold/15">
              <a href={link.href} className={`${linkClass} block py-3 text-2xl`} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={STEAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-3 font-heading text-2xl text-gold"
            >
              В Steam
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only">(откроется в новой вкладке)</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

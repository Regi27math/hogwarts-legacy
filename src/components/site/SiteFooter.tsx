import { ExternalLink } from "lucide-react";

import { Divider, Monogram } from "./Ornament";

export function SiteFooter() {
  return (
    <footer className="bg-night-deep px-5 pt-16 pb-12 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <Divider />
        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <Monogram className="h-14 w-14 shrink-0" />
            <p className="max-w-md text-parchment/80">
              Неофициальный фан-проект. Иллюстрации созданы специально для сайта
            </p>
          </div>
          <a
            href="https://www.hogwartslegacy.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start border-b border-gold/70 pb-0.5 font-heading text-2xl text-gold transition-colors hover:border-gold-bright hover:text-gold-bright md:self-auto"
          >
            Официальный сайт игры
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
            <span className="sr-only">(откроется в новой вкладке)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

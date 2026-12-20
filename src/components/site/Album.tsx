import { useRef, useState, type KeyboardEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import galFlight from "@/assets/gal-flight.webp";
import galGreenhouse from "@/assets/gal-greenhouse.webp";
import galHippogriff from "@/assets/gal-hippogriff.webp";
import galRoom from "@/assets/gal-room.webp";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./Ornament";

type Shot = {
  src: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
  /** Placement in the asymmetric grid. */
  cell: string;
};

const SHOTS: readonly Shot[] = [
  {
    src: galFlight,
    width: 1536,
    height: 1024,
    caption: "Полёт над долиной",
    alt: "Ученик на метле летит над зелёной долиной с рекой в лучах закатного солнца, вдали замок",
    cell: "md:col-span-7 md:row-span-1 md:mt-10",
  },
  {
    src: galGreenhouse,
    width: 1024,
    height: 1536,
    caption: "Теплица с мандрагорами",
    alt: "Ученица в меховых наушниках вытаскивает мандрагору из горшка в стеклянной теплице",
    cell: "md:col-span-5 md:row-span-2",
  },
  {
    src: galRoom,
    width: 1024,
    height: 1536,
    caption: "Выручай-комната",
    alt: "Сводчатая комната с книжными полками и котлами; ученица взмахом палочки создаёт кресло",
    cell: "md:col-span-3 md:row-span-1",
  },
  {
    src: galHippogriff,
    width: 1536,
    height: 1024,
    caption: "Гиппогриф у озера",
    alt: "Серебристый гиппогриф и ученик кланяются друг другу на берегу горного озера на рассвете",
    cell: "md:col-span-4 md:row-span-1 md:-mt-10",
  },
];

const navButton =
  "inline-flex h-12 w-12 shrink-0 items-center justify-center border border-gold/50 bg-night/80 text-gold transition-colors hover:border-gold-bright hover:text-gold-bright";

export function Album() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const current = openIndex === null ? undefined : SHOTS[openIndex];
  // The thumbnail that opened the dialog gets focus back when it closes.
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const step = (delta: number) =>
    setOpenIndex((index) => (index === null ? index : (index + delta + SHOTS.length) % SHOTS.length));

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  return (
    <section
      id="album"
      aria-labelledby="album-title"
      className="relative bg-linear-to-b from-petrol/60 via-night to-night-deep py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <SectionHeading numeral="IV" id="album-title" title="Альбом путешествий" className="lg:ml-[36%]" />

        <ul className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12 md:grid-rows-[22rem_20rem] md:gap-x-8 md:gap-y-16 lg:grid-rows-[27rem_24rem]">
          {SHOTS.map((shot, index) => (
            <li key={shot.caption} className={cn("min-h-0", shot.cell)}>
              <figure className="flex h-full flex-col">
                <button
                  type="button"
                  onClick={(event) => {
                    openerRef.current = event.currentTarget;
                    setOpenIndex(index);
                  }}
                  aria-label={`Увеличить: ${shot.caption}`}
                  className="group block min-h-0 flex-1 overflow-hidden shadow-deep"
                >
                  <img
                    src={shot.src}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    decoding="async"
                    alt={shot.alt}
                    className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] md:aspect-auto"
                  />
                </button>
                <figcaption className="mt-3 flex items-baseline gap-3 font-heading text-2xl text-parchment italic">
                  <span className="font-display text-base not-italic text-gold" aria-hidden="true">
                    {["I", "II", "III", "IV"][index]}
                  </span>
                  {shot.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <Dialog.Root open={current !== undefined} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-night-deep/95" />
          <Dialog.Content
            onKeyDown={onKeyDown}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              openerRef.current?.focus();
            }}
            aria-describedby={undefined}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 outline-hidden sm:p-8"
          >
            {current && openIndex !== null && (
              <>
                <img
                  src={current.src}
                  width={current.width}
                  height={current.height}
                  alt={current.alt}
                  className="max-h-[72svh] w-auto max-w-full object-contain shadow-deep"
                />
                <div className="flex w-full max-w-3xl items-center justify-between gap-4">
                  <button type="button" onClick={() => step(-1)} aria-label="Предыдущая иллюстрация" className={navButton}>
                    <ChevronLeft aria-hidden="true" className="h-6 w-6" />
                  </button>
                  <div className="min-w-0 text-center">
                    <Dialog.Title className="font-heading text-2xl text-parchment italic sm:text-3xl">
                      {current.caption}
                    </Dialog.Title>
                    <p className="text-parchment/70" aria-live="polite">
                      {openIndex + 1} из {SHOTS.length}
                    </p>
                  </div>
                  <button type="button" onClick={() => step(1)} aria-label="Следующая иллюстрация" className={navButton}>
                    <ChevronRight aria-hidden="true" className="h-6 w-6" />
                  </button>
                </div>
                <Dialog.Close aria-label="Закрыть" className={cn(navButton, "absolute top-4 right-4")}>
                  <X aria-hidden="true" className="h-6 w-6" />
                </Dialog.Close>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}

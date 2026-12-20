import { useState, type CSSProperties } from "react";

import bannerGryffindor from "@/assets/banner-gryffindor.webp";
import bannerHufflepuff from "@/assets/banner-hufflepuff.webp";
import bannerRavenclaw from "@/assets/banner-ravenclaw.webp";
import bannerSlytherin from "@/assets/banner-slytherin.webp";
import { cn } from "@/lib/utils";

import { SectionHeading, Star } from "./Ornament";

type House = {
  id: string;
  name: string;
  animal: string;
  color: string;
  tint: string;
  banner: string;
  alt: string;
  values: readonly string[];
  commonRoom: string;
};

const HOUSES: readonly House[] = [
  {
    id: "gryffindor",
    name: "Гриффиндор",
    animal: "лев",
    color: "var(--house-gryffindor)",
    tint: "var(--house-gryffindor-tint)",
    banner: bannerGryffindor,
    alt: "Бордовое тканое знамя с вышитым золотым львом",
    values: ["Храбрость", "Решительность", "Благородство"],
    commonRoom:
      "Гостиная находится высоко в башне: вход скрыт за портретом, внутри — камин, алые гобелены и глубокие кресла.",
  },
  {
    id: "slytherin",
    name: "Слизерин",
    animal: "змея",
    color: "var(--house-slytherin)",
    tint: "var(--house-slytherin-tint)",
    banner: bannerSlytherin,
    alt: "Изумрудное тканое знамя с вышитой серебряной змеёй",
    values: ["Честолюбие", "Хитрость", "Находчивость"],
    commonRoom:
      "Гостиная спрятана в подземельях под Чёрным озером: сквозь окна сочится зеленоватый свет толщи воды.",
  },
  {
    id: "ravenclaw",
    name: "Когтевран",
    animal: "орёл",
    color: "var(--house-ravenclaw)",
    tint: "var(--house-ravenclaw-tint)",
    banner: bannerRavenclaw,
    alt: "Синее тканое знамя с вышитым бронзовым орлом",
    values: ["Ум", "Мудрость", "Любознательность"],
    commonRoom:
      "Гостиная занимает вершину башни: чтобы войти, нужно ответить на загадку, а под куполом потолка мерцают звёзды.",
  },
  {
    id: "hufflepuff",
    name: "Пуффендуй",
    animal: "барсук",
    color: "var(--house-hufflepuff)",
    tint: "var(--house-hufflepuff-tint)",
    banner: bannerHufflepuff,
    alt: "Медово-жёлтое тканое знамя с вышитым чёрным барсуком",
    values: ["Трудолюбие", "Верность", "Честность"],
    commonRoom:
      "Гостиная расположена рядом с кухнями, вход прячется среди бочек; внутри — круглая солнечная комната, полная растений.",
  },
];

export function Houses() {
  const [chosenId, setChosenId] = useState<string | null>(null);
  const chosen = HOUSES.find((house) => house.id === chosenId);

  return (
    <section
      id="houses"
      aria-labelledby="houses-title"
      className="relative bg-linear-to-b from-night via-night to-petrol/60 py-24 lg:py-36"
    >
      <div className="mx-auto grid max-w-[1500px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-14">
        <div className="lg:col-span-5 lg:pt-6">
          <SectionHeading numeral="III" id="houses-title" title="Какой факультет вам ближе?" />
          <div aria-live="polite" className="mt-10 min-h-[17rem]">
            {chosen ? (
              <div
                key={chosen.id}
                className="animate-rise-in border-l-4 pl-6"
                style={{ borderColor: chosen.color } as CSSProperties}
              >
                <p className="text-parchment/75">Символ — {chosen.animal}</p>
                <h3 className="font-heading text-5xl font-medium" style={{ color: chosen.tint }}>
                  {chosen.name}
                </h3>
                <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-lg text-parchment">
                  {chosen.values.map((value, index) => (
                    <li key={value} className="flex items-center gap-4">
                      {index > 0 && <Star className="h-2 w-2 text-gold" />}
                      {value}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 max-w-md text-lg leading-[1.75] text-parchment/90">{chosen.commonRoom}</p>
              </div>
            ) : (
              <p className="max-w-md text-lg text-parchment/85">
                Выберите знамя — покажем ценности факультета и расскажем, чем особенна его гостиная.
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div aria-hidden="true" className="mx-auto h-1 max-w-3xl bg-linear-to-r from-gold/20 via-gold to-gold/20" />
          <ul className="mx-auto grid max-w-3xl grid-cols-4 gap-3 sm:gap-6">
            {HOUSES.map((house) => {
              const selected = house.id === chosenId;
              return (
                <li key={house.id}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setChosenId(house.id)}
                    className="group flex w-full flex-col items-center"
                  >
                    <span
                      className={cn(
                        "block w-full origin-top transition-all duration-500",
                        selected ? "banner-chosen scale-y-100 saturate-100" : "banner-rest scale-y-[0.86] brightness-[0.8] saturate-[0.6] group-hover:brightness-90 group-hover:saturate-90",
                      )}
                    >
                      <img
                        src={house.banner}
                        width={600}
                        height={900}
                        loading="lazy"
                        decoding="async"
                        alt={house.alt}
                        className="aspect-[2/3] w-full object-cover"
                      />
                    </span>
                    <span className="mt-3 flex h-4 items-center justify-center text-gold" aria-hidden="true">
                      {selected && <Star className="h-4 w-4" />}
                    </span>
                    <span
                      className={cn(
                        "mt-1 font-heading text-[1.05rem] leading-tight sm:text-2xl",
                        selected ? "font-semibold text-gold underline underline-offset-8" : "text-parchment/80",
                      )}
                    >
                      {house.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

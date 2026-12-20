import { useState } from "react";

import locCastle from "@/assets/loc-castle.webp";
import locForest from "@/assets/loc-forest.webp";
import locVillage from "@/assets/loc-village.webp";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./Ornament";

type PlaceId = "castle" | "village" | "forest";

type Place = {
  id: PlaceId;
  name: string;
  /** Marker position on the map, in percent. */
  x: number;
  y: number;
  kicker: string;
  text: string;
  image: string;
  alt: string;
};

const PLACES: readonly Place[] = [
  {
    id: "castle",
    name: "Хогвартс",
    x: 45,
    y: 63,
    kicker: "Чем заняться: уроки и тайники",
    text: "Сходите на урок заклинаний к профессору Ронену и отработайте Акцио, а потом пройдитесь по коридорам с Ревелио — так находятся страницы полевого справочника и запертые комнаты с головоломками.",
    image: locCastle,
    alt: "Высокий каменный зал замка с витражами, парящими свечами и лестницами; ученик с книгами идёт к двери класса",
  },
  {
    id: "village",
    name: "Хогсмид",
    x: 74,
    y: 31,
    kicker: "Чем заняться: покупки и снаряжение",
    text: "Выберите свою первую палочку у Олливандера, купите рецепты и зелья в лавке Пепина и продайте лишнее снаряжение торговцам. После прогулки по лавкам загляните в «Три метлы».",
    image: locVillage,
    alt: "Заснеженная улица волшебной деревни в сумерках: витрины с палочками и склянками, фонари, ученик у окна лавки",
  },
  {
    id: "forest",
    name: "Запретный лес",
    x: 25,
    y: 27,
    kicker: "Чем заняться: вылазка в чащу",
    text: "Зажгите Люмос и идите по тропе между корнями: по пути собирайте ингредиенты для зелий и будьте готовы к схватке — в глубине леса прячутся паучьи логова.",
    image: locForest,
    alt: "Ночной древний лес с туманом и голубыми отблесками магии; ученик с зажжённой палочкой идёт по тропе",
  },
];

const DEFAULT_PLACE = PLACES[0] as Place;

function MapDrawing() {
  return (
    <svg viewBox="0 0 640 520" role="img" aria-label="Рисованная карта: замок у Чёрного озера, деревня на северо-востоке и лес на северо-западе" className="block h-auto w-full">
      <defs>
        <radialGradient id="paper" cx="50%" cy="45%" r="75%">
          <stop offset="0%" className="[stop-color:var(--map-paper)]" />
          <stop offset="70%" className="[stop-color:var(--map-paper)]" stopOpacity="0.85" />
          <stop offset="100%" className="[stop-color:var(--map-edge)]" />
        </radialGradient>
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="4" seed="7" />
          <feColorMatrix values="0 0 0 0 0.16  0 0 0 0 0.1  0 0 0 0 0.04  0 0 0 0.55 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <filter id="rough">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
      </defs>

      {/* Paper */}
      <g filter="url(#rough)">
        <rect x="10" y="10" width="620" height="500" rx="6" fill="url(#paper)" />
      </g>
      <rect x="10" y="10" width="620" height="500" rx="6" className="fill-map-edge" filter="url(#grain)" />
      <rect x="30" y="30" width="580" height="460" className="fill-none stroke-map-ink/40" strokeWidth="1" />
      <rect x="36" y="36" width="568" height="448" className="fill-none stroke-map-ink/25" strokeWidth="0.75" strokeDasharray="2 5" />

      <g className="fill-none stroke-map-ink" strokeLinecap="round" strokeLinejoin="round">
        {/* Mountains */}
        <g strokeWidth="1.6" opacity="0.75">
          <path d="M330 92l26-40 20 28 16-22 30 44" />
          <path d="M356 52l6 16-8 8M392 58l5 14" strokeWidth="1" />
          <path d="M470 78l22-30 24 34" />
          <path d="M540 150l20-26 22 30" />
        </g>

        {/* Black Lake */}
        <path
          d="M120 372c-14-44 30-74 84-70 40 3 60-22 104-14 38 7 44 40 96 44 54 4 96 22 98 62 2 44-64 62-142 60-70-2-104 18-162 6-48-10-66-48-78-88Z"
          className="fill-map-ink/20"
          strokeWidth="1.8"
        />
        <g strokeWidth="1" opacity="0.6">
          <path d="M190 356q8-6 16 0t16 0M300 420q8-6 16 0t16 0M420 392q8-6 16 0t16 0M240 410q8-6 16 0t16 0M360 352q8-6 16 0t16 0" />
        </g>

        {/* Trails */}
        <g strokeWidth="1.6" strokeDasharray="3 7" opacity="0.85">
          <path d="M300 300c20-50 70-60 100-90s40-40 62-52" />
          <path d="M282 296c-30-40-60-60-110-110" />
          <path d="M190 160c80-30 170-20 262-8" />
        </g>

        {/* Forbidden Forest */}
        <g strokeWidth="1.4">
          {[
            [92, 150], [118, 128], [146, 150], [128, 176], [100, 190], [160, 120], [188, 142], [74, 118],
            [110, 92], [146, 90], [182, 100], [206, 124], [66, 170], [156, 188], [86, 214],
          ].map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M${x} ${y}l-9 16h18Zm0 16v7`} className="fill-map-ink/25" />
          ))}
        </g>

        {/* Castle */}
        <g strokeWidth="1.6" className="fill-map-paper">
          <path d="M256 300v-34l8-16 8 16v34Z" />
          <path d="M272 300v-52l10-22 10 22v52Z" />
          <path d="M292 300v-30l7-14 7 14v30Z" />
          <path d="M306 300v-20h22v20Z" />
          <path d="M240 300h96" />
          <path d="M328 290h36m-30 0v10m10-10v10m10-10v10" strokeWidth="1.2" />
        </g>

        {/* Village */}
        <g strokeWidth="1.4" className="fill-map-paper">
          <path d="M452 150v-14l10-10 10 10v14Z" />
          <path d="M476 156v-16l11-11 11 11v16Z" />
          <path d="M500 148v-12l9-9 9 9v12Z" />
          <path d="M462 172v-12l9-9 9 9v12Z" />
        </g>

        {/* Compass */}
        <g transform="translate(552 420)">
          <circle r="34" strokeWidth="1.2" />
          <circle r="27" strokeWidth="0.75" strokeDasharray="1.5 4" />
          <path d="M0-30 6-6 30 0 6 6 0 30-6 6-30 0-6-6Z" className="fill-map-ink/25" strokeWidth="1.2" />
          <path d="M0-30 6-6-6-6Z" className="fill-map-ink" strokeWidth="1" />
        </g>
      </g>

      <g className="fill-map-ink font-heading" fontStyle="italic">
        <text x="552" y="378" textAnchor="middle" fontSize="18" fontStyle="normal">
          С
        </text>
        <text x="300" y="398" textAnchor="middle" fontSize="20" letterSpacing="2">
          Чёрное озеро
        </text>
      </g>
    </svg>
  );
}

export function AreaMap() {
  const [activeId, setActiveId] = useState<PlaceId>("castle");
  const active = PLACES.find((place) => place.id === activeId) ?? DEFAULT_PLACE;

  return (
    <section
      id="map"
      aria-labelledby="map-title"
      className="relative bg-linear-to-b from-petrol/70 via-petrol to-night py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <SectionHeading numeral="II" id="map-title" title="Карта окрестностей" className="lg:ml-[8%]" />
        <p className="mt-6 max-w-xl text-lg text-parchment/85 lg:ml-[8%]">
          Три места, с которых стоит начать. Выберите метку на карте — и узнаете, чем там заняться.
        </p>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[36rem] -rotate-1 shadow-deep">
              <MapDrawing />
              {PLACES.map((place) => {
                const selected = place.id === activeId;
                return (
                  <button
                    key={place.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveId(place.id)}
                    style={{ left: `${place.x}%`, top: `${place.y}%` }}
                    className="group absolute flex min-h-12 min-w-12 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1.5 px-1 focus-visible:outline-map-ink"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "block rotate-45 border-2 border-map-ink transition-all",
                        selected
                          ? "h-5 w-5 bg-map-ink shadow-[0_0_0_4px_var(--map-paper),0_0_0_6px_var(--map-ink)]"
                          : "h-3.5 w-3.5 bg-map-paper group-hover:bg-map-ink/40",
                      )}
                    />
                    <span
                      className={cn(
                        "px-1.5 font-heading text-lg leading-tight whitespace-nowrap text-map-ink sm:text-xl",
                        selected ? "bg-map-ink font-semibold text-map-paper" : "bg-map-paper/90 font-medium underline decoration-map-ink/50 underline-offset-4",
                      )}
                    >
                      {place.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div role="group" aria-label="Выбрать место списком" className="mb-6 flex flex-wrap gap-x-7 gap-y-1 lg:hidden">
              {PLACES.map((place) => {
                const selected = place.id === activeId;
                return (
                  <button
                    key={place.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveId(place.id)}
                    className={cn(
                      "min-h-12 border-b-2 font-heading text-2xl transition-colors",
                      selected ? "border-gold text-gold" : "border-transparent text-parchment/75 hover:text-parchment",
                    )}
                  >
                    {place.name}
                  </button>
                );
              })}
            </div>

            <div aria-live="polite">
              <div key={active.id} className="animate-rise-in">
                <img
                  src={active.image}
                  width={1536}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  alt={active.alt}
                  className="aspect-[16/10] w-full object-cover shadow-deep"
                />
                <div className="mt-8 max-w-2xl lg:ml-10">
                  <p className="text-gold">{active.kicker}</p>
                  <h3 className="mt-1 font-heading text-5xl font-medium text-parchment">{active.name}</h3>
                  <p className="mt-4 text-lg leading-[1.75] text-parchment/90">{active.text}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

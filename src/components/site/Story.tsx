import envelope from "@/assets/envelope.webp";

import { SectionHeading } from "./Ornament";

export function Story() {
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="relative overflow-hidden bg-linear-to-b from-night via-night to-petrol/70 py-24 lg:py-36"
    >
      <div className="mx-auto grid max-w-[1500px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-14">
        <div className="lg:col-span-7 lg:-ml-24">
          <img
            src={envelope}
            width={1536}
            height={1024}
            loading="lazy"
            decoding="async"
            alt="Раскрытый пергаментный конверт со сломанной сургучной печатью, перо и свеча на кожаной столешнице"
            className="fade-edges w-full"
          />
        </div>

        <div className="lg:col-span-5 lg:pt-10">
          <SectionHeading numeral="I" id="story-title" title="Письмо пришло поздно" />
          <div className="mt-8 max-w-[34rem] space-y-6 text-lg leading-[1.75] text-parchment/90">
            <p>
              Конец XIX века. Письмо из Хогвартса находит вас не в одиннадцать лет, а гораздо позже, поэтому вы
              начинаете сразу с пятого курса. Почему так вышло, игра не говорит — это ваша отправная точка. Рядом
              с первых минут профессор Фиг: он везёт вас в школу и помогает нагнать то, что однокурсники учили
              четыре года.
            </p>
            <p>
              У вас есть редкий дар — вы видите следы древней магии, которые почти никто не замечает. Они тянутся
              по коридорам и подземельям и ведут к тайне, спрятанной в самом замке. А между уроками вас ждут
              дуэли с соперниками и полёты на метле над окрестными долинами.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

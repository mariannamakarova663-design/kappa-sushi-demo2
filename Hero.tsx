"use client";

import { ArrowDown, Bike, Clock, Fish, BadgePercent } from "lucide-react";

const HERO_IMG =
  "https://static.tildacdn.com/stor6462-6436-4862-a130-373336323737/d329dc320de8eb1e4bb33a38a2bb0272.jpg";

const MARQUEE = [
  "Роллы",
  "Суши",
  "Сеты",
  "Вок",
  "Сашими",
  "Онигири",
  "Темпура",
  "Поке",
  "Супы",
  "Десерты",
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      {/* glow */}
      <div className="pointer-events-none absolute -top-40 right-[-10%] size-[560px] rounded-full bg-brand/20 blur-[140px]" />
      <div className="pointer-events-none absolute left-[-15%] top-1/3 size-[420px] rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-6 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-cream/80">
            <span className="size-2 animate-pulse rounded-full bg-brand" />
            Доставка японской кухни в Клину
          </div>

          <h1 className="mt-6 font-display text-[clamp(2rem,5.2vw,3.9rem)] font-bold leading-[1.08]">
            Суши, роллы
            <br />
            и сеты —{" "}
            <span className="text-brand">свежие</span> и{" "}
            <span className="text-stroke">быстрые</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-cream/65 sm:text-lg">
            Готовим из свежих ингредиентов каждый день. Более 230 блюд в меню —
            от классической Филадельфии до больших сетов для компании.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#catalog"
              className="group flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              Смотреть меню
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#sets"
              className="flex items-center gap-2 rounded-full border border-line bg-panel px-7 py-3.5 text-sm font-bold text-cream transition hover:border-cream/40"
            >
              <BadgePercent className="size-4 text-gold" />
              Сеты от 999 ₽
            </a>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-3 gap-3">
            {[
              { icon: Clock, title: "10:30–22:30", sub: "без выходных" },
              { icon: Bike, title: "от 45 мин", sub: "доставка по Клину" },
              { icon: Fish, title: "230+ блюд", sub: "свежие каждый день" },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-line bg-panel/70 p-3.5"
              >
                <f.icon className="size-5 text-brand" />
                <p className="mt-2 text-sm font-extrabold">{f.title}</p>
                <p className="text-xs text-cream/55">{f.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="absolute -inset-3 rounded-[2.5rem] border border-line/60" />
          <div className="relative overflow-hidden rounded-[2rem]">
            <img
              src={HERO_IMG}
              alt="Сет роллов Kappa Sushi"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-cream/70">
                  Хит продаж
                </p>
                <p className="font-display text-lg font-semibold">
                  Сет «Десять вкусов»
                </p>
              </div>
              <div className="rounded-2xl bg-brand px-4 py-2.5 text-right">
                <p className="text-[11px] font-bold uppercase text-white/70">
                  80 шт · 1800 г
                </p>
                <p className="font-display text-lg font-bold leading-none">
                  2 899 ₽
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* marquee */}
      <div className="relative border-y border-line bg-panel/60 py-3.5">
        <div className="flex w-max animate-marquee gap-0">
          {[...MARQUEE, ...MARQUEE].map((word, i) => (
            <span
              key={i}
              className="flex items-center gap-6 pr-6 font-display text-sm font-medium uppercase tracking-[0.2em] text-cream/50"
            >
              {word}
              <span className="size-1.5 rounded-full bg-brand" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

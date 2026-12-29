"use client";

import {
  Bike,
  Clock,
  MapPin,
  Phone,
  Mail,
  Fish,
  Leaf,
  Wallet,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import type { ProductWithCategory } from "@/lib/types";
import { useCart } from "@/lib/cart";
import { formatPrice, parseMeta } from "@/lib/format";

const SETS_IMG =
  "https://static.tildacdn.com/stor3163-3039-4633-b331-343032316633/a8d1cf41bdf65866e10c4ac4e2b63de3.jpg";

export function SetsPromo({ sets }: { sets: ProductWithCategory[] }) {
  const { add, openCart } = useCart();
  const top = [...sets].sort((a, b) => a.price - b.price).slice(0, 3);

  return (
    <section id="sets" className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-panel">
          <img
            src={SETS_IMG}
            alt="Сеты роллов"
            className="absolute inset-0 size-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
          <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:p-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
                Для компании
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">
                Сеты роллов
                <br />
                от 999 ₽
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/65 sm:text-base">
                40 видов сетов — от компактных на двоих до гигантских на 96
                штук. Идеально для вечеринки, офиса или семейного ужина.
              </p>
              <a
                href="#catalog"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
              >
                Все сеты <ArrowRight className="size-4" />
              </a>
            </div>

            <div className="flex flex-col gap-3">
              {top.map((s) => {
                const meta = parseMeta(s.title);
                return (
                  <div
                    key={s.id}
                    className="flex items-center gap-4 rounded-2xl border border-line bg-ink/70 p-3.5 backdrop-blur"
                  >
                    <img
                      src={s.image}
                      alt={s.title}
                      className="size-14 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-sm font-bold">{s.title}</p>
                      <p className="text-xs text-cream/55">
                        {meta.pieces}
                        {meta.weight ? ` · ${meta.weight}` : ""}
                      </p>
                    </div>
                    <p className="shrink-0 font-display text-base font-bold text-gold">
                      {formatPrice(s.price)}
                    </p>
                    <button
                      onClick={() => {
                        add(s);
                        openCart();
                      }}
                      className="shrink-0 rounded-full bg-brand px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-dark"
                    >
                      В корзину
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const ZONES = [
  { name: "Клин", time: "45–60 мин", fee: "150 ₽" },
  { name: "Высоковск", time: "60–90 мин", fee: "250 ₽" },
  { name: "Ямуга", time: "60–90 мин", fee: "250 ₽" },
  { name: "Пос. Чайковского", time: "60–90 мин", fee: "300 ₽" },
  { name: "Село Петровское", time: "60–90 мин", fee: "300 ₽" },
  { name: "Дер. Зубова", time: "60–90 мин", fee: "300 ₽" },
  { name: "Дер. Мелеевка", time: "60–90 мин", fee: "300 ₽" },
  { name: "Дер. Шевлякова", time: "60–90 мин", fee: "300 ₽" },
];

export function Delivery() {
  return (
    <section id="delivery" className="scroll-mt-20 border-y border-line bg-panel/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
              Доставка
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Быстро привезём
              <br />
              по городу
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/65 sm:text-base">
              Мы ценим ваше время: быстрая доставка по Клину и удобный
              самовывоз. Закажите любимые блюда — и получите их в кратчайшие
              сроки.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              {[
                {
                  icon: Bike,
                  title: "Бесплатно от 1 500 ₽",
                  sub: "по Клину — доставка 150 ₽",
                },
                {
                  icon: Clock,
                  title: "Ежедневно 10:30–22:30",
                  sub: "работаем без выходных",
                },
                {
                  icon: Wallet,
                  title: "Картой или наличными",
                  sub: "оплата при получении или онлайн",
                },
              ].map((f) => (
                <div key={f.title} className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand/12">
                    <f.icon className="size-5 text-brand" />
                  </span>
                  <div>
                    <p className="font-bold">{f.title}</p>
                    <p className="text-sm text-cream/55">{f.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-line">
            <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 border-b border-line bg-panel-2 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-cream/50">
              <span>Населённый пункт</span>
              <span>Срок</span>
              <span>Стоимость</span>
            </div>
            {ZONES.map((z, i) => (
              <div
                key={z.name}
                className={`grid grid-cols-[1fr_auto_auto] items-center gap-x-4 px-5 py-3.5 text-sm ${
                  i % 2 === 0 ? "bg-panel" : "bg-ink/40"
                }`}
              >
                <span className="flex items-center gap-2 font-semibold">
                  <MapPin className="size-4 shrink-0 text-brand" />
                  {z.name}
                </span>
                <span className="text-cream/60">{z.time}</span>
                <span className="font-bold text-gold">{z.fee}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
              О нас
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">
              Японская кухня,
              <br />
              приготовленная с любовью
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-cream/65 sm:text-base">
              Kappa Sushi — ресторан японской кухни в Клину. Мы готовим роллы,
              суши, вок и многое другое из свежих ингредиентов — каждый заказ
              собирается после поступления, поэтому блюда всегда тёплые,
              сочные и ароматные.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-cream/65 sm:text-base">
              В меню — более 230 позиций: классические и запечённые роллы,
              темпура, сеты, суши, сашими, поке, супы и десерты. А ещё у нас
              есть мобильное приложение — заказывать стало ещё быстрее.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { icon: Fish, value: "230+", label: "блюд в меню" },
                { icon: Leaf, value: "100%", label: "свежие ингредиенты" },
                { icon: Clock, value: "7/7", label: "без выходных" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-line bg-panel p-4 text-center"
                >
                  <s.icon className="mx-auto size-5 text-brand" />
                  <p className="mt-2 font-display text-xl font-bold">{s.value}</p>
                  <p className="text-xs text-cream/55">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-line">
              <img
                src="https://static.tildacdn.com/stor6333-3934-4332-b962-663938626630/15231603.jpg"
                alt="Филадельфия Классика"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-2xl border border-line bg-ink/90 px-5 py-4 backdrop-blur sm:left-8 sm:right-auto">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-cream/55">
                  Фирменный ролл
                </p>
                <p className="font-display text-base font-bold">
                  Филадельфия Классика
                </p>
              </div>
              <p className="font-display text-xl font-bold text-brand">675 ₽</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const APP_LINKS = [
  {
    name: "App Store",
    href: "https://itunes.apple.com/app/id6757806123",
  },
  {
    name: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.rubeacon.sushikappa",
  },
  {
    name: "RuStore",
    href: "https://www.rustore.ru/catalog/app/com.rubeacon.sushikappa",
  },
  {
    name: "AppGallery",
    href: "https://appgallery.huawei.com/app/C116654617",
  },
];

export function Footer() {
  return (
    <footer id="contacts" className="scroll-mt-20 border-t border-line bg-panel/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-full bg-brand font-display text-sm font-bold text-white">
                K
              </span>
              <span className="font-display text-base font-semibold">
                KAPPA<span className="text-brand">·</span>SUSHI
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-cream/55">
              Доставка японской кухни в Клину: роллы, суши, вок и многое
              другое. Работаем без выходных с 10:30 до 22:30.
            </p>
            <a
              href="https://vk.com/sushiklin"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-bold text-cream/75 transition hover:border-brand hover:text-brand"
            >
              <MessageCircle className="size-4" />
              Мы ВКонтакте
            </a>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-cream/45">
              Контакты
            </h4>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>г. Клин, ул. Карла Маркса, 8А</span>
              </li>
              <li>
                <a
                  href="tel:+79778775277"
                  className="flex items-center gap-2.5 font-bold transition hover:text-brand"
                >
                  <Phone className="size-4 shrink-0 text-brand" />
                  +7 977 877-52-77
                </a>
              </li>
              <li>
                <a
                  href="mailto:kappa.sushi@mail.ru"
                  className="flex items-center gap-2.5 transition hover:text-brand"
                >
                  <Mail className="size-4 shrink-0 text-brand" />
                  kappa.sushi@mail.ru
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="size-4 shrink-0 text-brand" />
                Ежедневно 10:30–22:30
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-cream/45">
              Категории
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-cream/65">
              {[
                "Сеты",
                "Холодные роллы",
                "Запеченные роллы",
                "Темпурные роллы",
                "Суши",
                "Сашими",
                "Вок лапша",
                "Поке и салаты",
                "Супы",
                "Напитки",
              ].map((c) => (
                <li key={c}>
                  <a href="#catalog" className="transition hover:text-brand">
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-cream/45">
              Наше приложение
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-cream/55">
              Скачайте приложение — заказывайте ещё быстрее!
            </p>
            <div className="mt-4 flex flex-col gap-2">
              {APP_LINKS.map((app) => (
                <a
                  key={app.name}
                  href={app.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-line bg-ink px-4 py-3 text-sm font-bold transition hover:border-brand"
                >
                  {app.name}
                  <ArrowRight className="size-4 text-brand" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-cream/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Kappa Sushi. Все права защищены.</p>
          <p>Сделано с любовью к суши в Клину</p>
        </div>
      </div>
    </footer>
  );
}

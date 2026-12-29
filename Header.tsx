"use client";

import { useEffect, useState } from "react";
import { ShoppingBag, Phone, Menu, X, Clock } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

const NAV = [
  { href: "#catalog", label: "Каталог" },
  { href: "#sets", label: "Сеты" },
  { href: "#delivery", label: "Доставка" },
  { href: "#about", label: "О нас" },
  { href: "#contacts", label: "Контакты" },
];

export default function Header() {
  const { count, total, openCart, lastAddedAt } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!lastAddedAt) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 300);
    return () => clearTimeout(t);
  }, [lastAddedAt]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-ink/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-full bg-brand font-display text-sm font-bold text-white">
            K
          </span>
          <span className="font-display text-sm font-semibold tracking-wide sm:text-base">
            KAPPA<span className="text-brand">·</span>SUSHI
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-cream/70 transition hover:text-cream"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="tel:+79778775277"
            className="hidden items-center gap-2 text-sm font-bold text-cream/90 transition hover:text-brand md:flex"
          >
            <Phone className="size-4 text-brand" />
            +7 977 877-52-77
          </a>
          <span className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-cream/70 xl:flex">
            <Clock className="size-3.5 text-brand" />
            10:30–22:30
          </span>

          <button
            onClick={openCart}
            className={`relative flex items-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark ${
              bump ? "scale-105" : "scale-100"
            }`}
          >
            <ShoppingBag className="size-4.5" />
            <span className="hidden sm:inline">{formatPrice(total)}</span>
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-cream text-[11px] font-extrabold text-ink">
                {count}
              </span>
            )}
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full border border-line text-cream lg:hidden"
            aria-label="Меню"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-line bg-ink/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-semibold text-cream/80 transition hover:bg-panel hover:text-cream"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:+79778775277"
              className="mt-2 flex items-center gap-2 rounded-xl bg-panel px-3 py-3 font-bold text-brand"
            >
              <Phone className="size-4" /> +7 977 877-52-77
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

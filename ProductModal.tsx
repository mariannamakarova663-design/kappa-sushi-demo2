"use client";

import { useEffect, useState } from "react";
import { X, Plus, Minus, ShoppingBag, Scale, Flame } from "lucide-react";
import type { ProductWithCategory } from "@/lib/types";
import { useCart } from "@/lib/cart";
import { formatPrice, parseMeta } from "@/lib/format";

interface Props {
  product: ProductWithCategory;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: Props) {
  const { add, openCart } = useCart();
  const [qty, setQty] = useState(1);
  const meta = parseMeta(product.title);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleAdd = () => {
    add(product, qty);
    onClose();
    openCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <button
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Закрыть"
      />
      <div className="animate-pop relative grid max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-panel sm:rounded-3xl md:grid-cols-2">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full bg-ink/70 text-cream backdrop-blur transition hover:bg-brand"
          aria-label="Закрыть"
        >
          <X className="size-5" />
        </button>

        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[420px]">
          <img
            src={product.image}
            alt={product.title}
            className="absolute inset-0 size-full object-cover"
          />
          {product.isPopular && (
            <span className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-brand px-3 py-1.5 text-xs font-bold uppercase text-white">
              <Flame className="size-3.5" /> Хит продаж
            </span>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            {product.categoryName}
          </span>
          <h3 className="mt-2 font-display text-xl font-bold leading-snug sm:text-2xl">
            {product.title}
          </h3>

          <div className="mt-3 flex flex-wrap gap-2">
            {meta.weight && (
              <span className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-bold text-cream/75">
                <Scale className="size-3.5 text-brand" /> {meta.weight}
              </span>
            )}
            {meta.pieces && (
              <span className="rounded-full border border-line px-3 py-1.5 text-xs font-bold text-cream/75">
                {meta.pieces}
              </span>
            )}
          </div>

          {product.descr && (
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-cream/45">
                Состав
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-cream/75">
                {product.descr}
              </p>
            </div>
          )}

          <p className="mt-4 text-xs leading-relaxed text-cream/45">
            Подаётся с имбирём, васаби и соевым соусом. Приготовлено после
            заказа из свежих ингредиентов.
          </p>

          <div className="mt-auto pt-8">
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-2xl font-bold">
                {formatPrice(product.price * qty)}
              </p>
              <div className="flex items-center gap-1 rounded-full bg-panel-2 p-1">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="grid size-9 place-items-center rounded-full text-cream/80 transition hover:bg-line"
                  aria-label="Уменьшить"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-7 text-center font-extrabold">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="grid size-9 place-items-center rounded-full bg-brand text-white transition hover:bg-brand-dark"
                  aria-label="Увеличить"
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </div>
            <button
              onClick={handleAdd}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-sm font-bold text-white transition hover:bg-brand-dark active:scale-[0.98]"
            >
              <ShoppingBag className="size-4.5" />
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { Plus, Minus, Flame, Scale } from "lucide-react";
import type { ProductWithCategory } from "@/lib/types";
import { useCart } from "@/lib/cart";
import { formatPrice, parseMeta } from "@/lib/format";

interface Props {
  product: ProductWithCategory;
  onOpen: (product: ProductWithCategory) => void;
}

export default function ProductCard({ product, onOpen }: Props) {
  const { add, setQty, qtyOf } = useCart();
  const qty = qtyOf(product.id);
  const meta = parseMeta(product.title);

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-panel transition duration-300 hover:-translate-y-1 hover:border-cream/25 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
      <button
        onClick={() => onOpen(product)}
        className="relative block aspect-[4/3] w-full overflow-hidden text-left"
        aria-label={product.title}
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="size-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-cream/90 backdrop-blur">
          {product.categoryName}
        </span>
        {product.isPopular && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
            <Flame className="size-3" /> Хит
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-4">
        <button onClick={() => onOpen(product)} className="text-left">
          <h3 className="line-clamp-2 min-h-10 text-[15px] font-bold leading-snug transition group-hover:text-brand">
            {product.title}
          </h3>
        </button>

        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-cream/50">
          {meta.weight && (
            <span className="flex items-center gap-1">
              <Scale className="size-3.5" /> {meta.weight}
            </span>
          )}
          {meta.pieces && <span>{meta.pieces}</span>}
        </div>

        {product.descr && (
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-cream/50">
            {product.descr}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <p className="font-display text-lg font-bold">{formatPrice(product.price)}</p>

          {qty === 0 ? (
            <button
              onClick={() => add(product)}
              className="flex items-center gap-1.5 rounded-full bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark active:scale-95"
            >
              <Plus className="size-4" />
              В корзину
            </button>
          ) : (
            <div className="flex items-center gap-1 rounded-full bg-panel-2 p-1">
              <button
                onClick={() => setQty(product.id, qty - 1)}
                className="grid size-8 place-items-center rounded-full text-cream/80 transition hover:bg-line hover:text-cream"
                aria-label="Уменьшить"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-6 text-center text-sm font-extrabold">{qty}</span>
              <button
                onClick={() => setQty(product.id, qty + 1)}
                className="grid size-8 place-items-center rounded-full bg-brand text-white transition hover:bg-brand-dark"
                aria-label="Увеличить"
              >
                <Plus className="size-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

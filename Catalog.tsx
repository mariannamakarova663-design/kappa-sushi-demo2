"use client";

import { useMemo, useState } from "react";
import { Search, LayoutGrid, ArrowUpDown, PackageSearch } from "lucide-react";
import type { Category, ProductWithCategory } from "@/lib/types";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";

interface Props {
  categories: Category[];
  products: ProductWithCategory[];
}

type SortKey = "popular" | "cheap" | "expensive";

const SORT_LABELS: Record<SortKey, string> = {
  popular: "Сначала хиты",
  cheap: "Сначала дешевле",
  expensive: "Сначала дороже",
};

export default function Catalog({ categories, products }: Props) {
  const [activeCat, setActiveCat] = useState<number | "all">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("popular");
  const [selected, setSelected] = useState<ProductWithCategory | null>(null);

  const filtered = useMemo(() => {
    let list = products;
    if (activeCat !== "all") {
      list = list.filter((p) => p.categoryId === activeCat);
    }
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.descr.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q)
      );
    }
    const sorted = [...list];
    if (sort === "cheap") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "expensive") sorted.sort((a, b) => b.price - a.price);
    else
      sorted.sort(
        (a, b) => Number(b.isPopular) - Number(a.isPopular) || a.id - b.id
      );
    return sorted;
  }, [products, activeCat, query, sort]);

  const countByCat = useMemo(() => {
    const map = new Map<number, number>();
    for (const p of products) map.set(p.categoryId, (map.get(p.categoryId) ?? 0) + 1);
    return map;
  }, [products]);

  return (
    <section id="catalog" className="relative scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
              Меню
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Каталог блюд
            </h2>
          </div>
          <p className="text-sm text-cream/55">
            {filtered.length} из {products.length} позиций
          </p>
        </div>

        {/* controls */}
        <div className="sticky top-16 z-30 -mx-4 mt-8 border-y border-line bg-ink/90 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
            <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto pb-1 xl:pb-0">
              <button
                onClick={() => setActiveCat("all")}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition ${
                  activeCat === "all"
                    ? "bg-brand text-white"
                    : "border border-line bg-panel text-cream/70 hover:border-cream/30 hover:text-cream"
                }`}
              >
                <LayoutGrid className="size-4" />
                Все
                <span className="text-xs opacity-70">{products.length}</span>
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCat(cat.id)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition ${
                    activeCat === cat.id
                      ? "bg-brand text-white"
                      : "border border-line bg-panel text-cream/70 hover:border-cream/30 hover:text-cream"
                  }`}
                >
                  {cat.name}
                  <span className="text-xs opacity-70">
                    {countByCat.get(cat.id) ?? 0}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <label className="relative flex-1 xl:w-64">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-cream/40" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Поиск блюда…"
                  className="w-full rounded-full border border-line bg-panel py-2.5 pl-10 pr-4 text-sm font-semibold text-cream placeholder:text-cream/35 focus:border-brand focus:outline-none"
                />
              </label>
              <label className="relative">
                <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-cream/40" />
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="appearance-none rounded-full border border-line bg-panel py-2.5 pl-10 pr-4 text-sm font-bold text-cream/80 focus:border-brand focus:outline-none"
                >
                  {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
                    <option key={k} value={k} className="bg-panel">
                      {SORT_LABELS[k]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </div>

        {/* grid */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onOpen={setSelected} />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-line py-20 text-center">
            <PackageSearch className="size-10 text-cream/30" />
            <p className="font-display text-lg font-semibold">Ничего не нашлось</p>
            <p className="max-w-sm text-sm text-cream/55">
              Попробуйте изменить запрос или выбрать другую категорию.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setActiveCat("all");
              }}
              className="mt-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>

      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

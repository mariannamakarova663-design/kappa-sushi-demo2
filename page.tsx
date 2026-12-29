import { db } from "@/db";
import { products, categories } from "@/db/schema";
import { asc, eq } from "drizzle-orm";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Catalog from "@/components/Catalog";
import CartDrawer from "@/components/CartDrawer";
import { SetsPromo, Delivery, About, Footer } from "@/components/Sections";
import type { ProductWithCategory } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categoryRows, productRows] = await Promise.all([
    db.select().from(categories).orderBy(asc(categories.sortOrder)),
    db
      .select({
        id: products.id,
        title: products.title,
        price: products.price,
        descr: products.descr,
        image: products.image,
        categoryId: products.categoryId,
        isPopular: products.isPopular,
        categoryName: categories.name,
        categorySlug: categories.slug,
      })
      .from(products)
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .orderBy(asc(categories.sortOrder), asc(products.id)),
  ]);

  const allProducts: ProductWithCategory[] = productRows;
  const sets = allProducts.filter((p) => p.categorySlug === "sety");

  return (
    <div className="min-h-screen bg-ink text-cream">
      <Header />
      <main>
        <Hero />
        <Catalog categories={categoryRows} products={allProducts} />
        <SetsPromo sets={sets} />
        <Delivery />
        <About />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}

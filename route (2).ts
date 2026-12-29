import { NextResponse } from "next/server";
import { db } from "@/db";
import { products, categories } from "@/db/schema";
import { asc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const categorySlug = searchParams.get("category");
  const query = (searchParams.get("q") ?? "").trim().toLowerCase();

  const rows = await db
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
    .orderBy(asc(categories.sortOrder), asc(products.id));

  let result = rows;
  if (categorySlug) {
    result = result.filter((r) => r.categorySlug === categorySlug);
  }
  if (query) {
    result = result.filter(
      (r) =>
        r.title.toLowerCase().includes(query) ||
        r.descr.toLowerCase().includes(query)
    );
  }

  return NextResponse.json({ products: result, total: result.length });
}

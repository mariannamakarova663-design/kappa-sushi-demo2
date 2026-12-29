import "dotenv/config";
import { db, pool } from "./index";
import { categories, products } from "./schema";
import catalog from "./catalog.json";

const CATEGORY_ORDER = [
  "Сеты",
  "Холодные роллы",
  "Запеченные роллы",
  "Темпурные роллы",
  "Классические роллы",
  "Суши",
  "Сашими",
  "Онигири",
  "Вок лапша",
  "Поке и салаты",
  "Супы",
  "Горячие закуски",
  "Напитки",
  "Доп. заказы",
];

const POPULAR_TITLES = [
  "Филадельфия Классика",
  "Сет Хит",
  "Сет Десять Вкусов",
  "Калифорния Темпура",
  "Сяке Темпура",
  "Унаги Запеченный",
  "Суши с лососем",
  "Сет Токио-Пати",
  "Сет Хрустящий Кайф",
  "Поке С Лососем",
];

function slugify(name: string): string {
  const map: Record<string, string> = {
    а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh",
    з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
    п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "c",
    ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu",
    я: "ya",
  };
  return name
    .toLowerCase()
    .split("")
    .map((ch) => map[ch] ?? ch)
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function main() {
  await db.delete(products);
  await db.delete(categories);

  const catNames = Array.from(new Set(catalog.map((p) => p.category)));
  const ordered = [
    ...CATEGORY_ORDER.filter((n) => catNames.includes(n)),
    ...catNames.filter((n) => !CATEGORY_ORDER.includes(n)),
  ];

  const insertedCats = await db
    .insert(categories)
    .values(
      ordered.map((name, i) => ({
        name,
        slug: slugify(name),
        sortOrder: i,
      }))
    )
    .returning();

  const catIdByName = new Map(insertedCats.map((c) => [c.name, c.id]));

  const rows = catalog.map((p) => ({
    title: p.title,
    price: p.price,
    descr: p.descr,
    image: p.image,
    categoryId: catIdByName.get(p.category)!,
    isPopular: POPULAR_TITLES.some((t) =>
      p.title.toLowerCase().includes(t.toLowerCase())
    ),
  }));

  // insert in chunks
  for (let i = 0; i < rows.length; i += 50) {
    await db.insert(products).values(rows.slice(i, i + 50));
  }

  const count = await db.select().from(products);
  console.log(`Seeded ${insertedCats.length} categories, ${count.length} products`);
  await pool.end();
}

main().catch(async (e) => {
  console.error(e);
  await pool.end();
  process.exit(1);
});

import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders, orderItems } from "@/db/schema";

export const dynamic = "force-dynamic";

interface OrderItemInput {
  productId?: number;
  title: string;
  price: number;
  quantity: number;
}

interface OrderInput {
  customerName: string;
  phone: string;
  address?: string;
  comment?: string;
  deliveryType?: string;
  paymentType?: string;
  total: number;
  items: OrderItemInput[];
}

export async function POST(req: Request) {
  let body: OrderInput;
  try {
    body = (await req.json()) as OrderInput;
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const customerName = (body.customerName ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const items = Array.isArray(body.items) ? body.items : [];

  if (customerName.length < 2) {
    return NextResponse.json({ error: "Укажите имя" }, { status: 400 });
  }
  if (phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ error: "Укажите корректный телефон" }, { status: 400 });
  }
  if (items.length === 0) {
    return NextResponse.json({ error: "Корзина пуста" }, { status: 400 });
  }

  const validItems = items.filter(
    (i) => i.title && Number.isFinite(i.price) && i.quantity > 0
  );
  if (validItems.length === 0) {
    return NextResponse.json({ error: "Некорректные позиции заказа" }, { status: 400 });
  }

  const total =
    Number.isFinite(body.total) && body.total > 0
      ? Math.round(body.total)
      : validItems.reduce((s, i) => s + i.price * i.quantity, 0);

  const deliveryType = body.deliveryType === "pickup" ? "pickup" : "delivery";
  const paymentType = body.paymentType === "cash" ? "cash" : "card";

  const [order] = await db
    .insert(orders)
    .values({
      customerName,
      phone,
      address: deliveryType === "pickup" ? "" : (body.address ?? "").trim(),
      comment: (body.comment ?? "").trim(),
      deliveryType,
      paymentType,
      total,
    })
    .returning({ id: orders.id });

  await db.insert(orderItems).values(
    validItems.map((i) => ({
      orderId: order.id,
      productId: typeof i.productId === "number" ? i.productId : null,
      title: i.title,
      price: Math.round(i.price),
      quantity: i.quantity,
    }))
  );

  return NextResponse.json({ ok: true, orderId: order.id });
}

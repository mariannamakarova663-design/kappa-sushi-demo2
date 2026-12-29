"use client";

import { useEffect, useState } from "react";
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Bike,
  Store,
  CreditCard,
  Banknote,
  CheckCircle2,
  Loader2,
  MapPin,
} from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

const FREE_DELIVERY_FROM = 1500;
const DELIVERY_FEE = 150;

type DeliveryType = "delivery" | "pickup";
type PaymentType = "card" | "cash";

export default function CartDrawer() {
  const { items, total, isOpen, closeCart, setQty, remove, clear } = useCart();
  const [deliveryType, setDeliveryType] = useState<DeliveryType>("delivery");
  const [paymentType, setPaymentType] = useState<PaymentType>("card");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const [orderId, setOrderId] = useState<number | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const deliveryFee =
    deliveryType === "pickup" || total >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const grandTotal = total + deliveryFee;
  const toFree = Math.max(0, FREE_DELIVERY_FROM - total);
  const progress = Math.min(100, (total / FREE_DELIVERY_FROM) * 100);

  const canSubmit =
    items.length > 0 &&
    name.trim().length >= 2 &&
    phone.replace(/\D/g, "").length >= 10 &&
    (deliveryType === "pickup" || address.trim().length >= 5) &&
    status !== "sending";

  async function submit() {
    if (!canSubmit) return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name.trim(),
          phone: phone.trim(),
          address: deliveryType === "pickup" ? "" : address.trim(),
          comment: comment.trim(),
          deliveryType,
          paymentType,
          total: grandTotal,
          items: items.map((i) => ({
            productId: i.product.id,
            title: i.product.title,
            price: i.product.price,
            quantity: i.qty,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Ошибка оформления");
      setOrderId(data.orderId);
      setStatus("done");
      clear();
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Не удалось оформить заказ");
    }
  }

  const inputCls =
    "w-full rounded-2xl border border-line bg-panel-2 px-4 py-3 text-sm font-semibold text-cream placeholder:text-cream/35 focus:border-brand focus:outline-none";

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
      <button
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
        onClick={closeCart}
        aria-label="Закрыть корзину"
      />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-ink shadow-2xl">
        {/* header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h3 className="flex items-center gap-2 font-display text-base font-bold">
            <ShoppingBag className="size-5 text-brand" />
            Корзина
          </h3>
          <button
            onClick={closeCart}
            className="grid size-9 place-items-center rounded-full border border-line text-cream/70 transition hover:border-brand hover:text-brand"
            aria-label="Закрыть"
          >
            <X className="size-5" />
          </button>
        </div>

        {status === "done" ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid size-20 place-items-center rounded-full bg-brand/15">
              <CheckCircle2 className="size-11 text-brand" />
            </span>
            <h4 className="font-display text-xl font-bold">Заказ принят!</h4>
            <p className="text-sm leading-relaxed text-cream/65">
              Номер заказа <span className="font-extrabold text-cream">№{orderId}</span>.
              Мы перезвоним вам в течение 5 минут для подтверждения.
            </p>
            <p className="text-sm text-cream/65">
              {deliveryType === "pickup"
                ? "Заберите заказ по адресу: г. Клин, ул. Карла Маркса, 8А."
                : "Курьер привезёт заказ в течение 45–60 минут."}
            </p>
            <button
              onClick={() => {
                setStatus("idle");
                closeCart();
              }}
              className="mt-2 rounded-full bg-brand px-7 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              Продолжить покупки
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid size-20 place-items-center rounded-full bg-panel">
              <ShoppingBag className="size-9 text-cream/30" />
            </span>
            <h4 className="font-display text-lg font-bold">Корзина пуста</h4>
            <p className="text-sm text-cream/60">
              Загляните в каталог — там больше 230 вкусных позиций.
            </p>
            <a
              href="#catalog"
              onClick={closeCart}
              className="mt-2 rounded-full bg-brand px-7 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              Перейти в каталог
            </a>
          </div>
        ) : (
          <>
            {/* items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="flex flex-col gap-3">
                {items.map(({ product, qty }) => (
                  <li
                    key={product.id}
                    className="flex gap-3 rounded-2xl border border-line bg-panel p-3"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="size-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm font-bold leading-snug">
                        {product.title}
                      </p>
                      <p className="mt-0.5 text-xs text-cream/50">
                        {formatPrice(product.price)} / шт
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-1 rounded-full bg-panel-2 p-0.5">
                          <button
                            onClick={() => setQty(product.id, qty - 1)}
                            className="grid size-7 place-items-center rounded-full text-cream/80 transition hover:bg-line"
                            aria-label="Уменьшить"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-extrabold">
                            {qty}
                          </span>
                          <button
                            onClick={() => setQty(product.id, qty + 1)}
                            className="grid size-7 place-items-center rounded-full bg-brand text-white transition hover:bg-brand-dark"
                            aria-label="Увеличить"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                        <p className="text-sm font-extrabold">
                          {formatPrice(product.price * qty)}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => remove(product.id)}
                      className="self-start text-cream/35 transition hover:text-brand"
                      aria-label="Удалить"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>

              {/* delivery type */}
              <div className="mt-5 grid grid-cols-2 gap-2">
                <button
                  onClick={() => setDeliveryType("delivery")}
                  className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-sm font-bold transition ${
                    deliveryType === "delivery"
                      ? "border-brand bg-brand/10 text-brand"
                      : "border-line bg-panel text-cream/60 hover:text-cream"
                  }`}
                >
                  <Bike className="size-4.5" /> Доставка
                </button>
                <button
                  onClick={() => setDeliveryType("pickup")}
                  className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-sm font-bold transition ${
                    deliveryType === "pickup"
                      ? "border-brand bg-brand/10 text-brand"
                      : "border-line bg-panel text-cream/60 hover:text-cream"
                  }`}
                >
                  <Store className="size-4.5" /> Самовывоз
                </button>
              </div>

              {/* free delivery progress */}
              {deliveryType === "delivery" && (
                <div className="mt-4 rounded-2xl border border-line bg-panel p-4">
                  <p className="text-xs font-semibold text-cream/65">
                    {toFree > 0 ? (
                      <>
                        До бесплатной доставки не хватает{" "}
                        <span className="font-extrabold text-gold">
                          {formatPrice(toFree)}
                        </span>
                      </>
                    ) : (
                      <span className="font-extrabold text-gold">
                        У вас бесплатная доставка!
                      </span>
                    )}
                  </p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-panel-2">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-gold to-brand transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* form */}
              <div className="mt-5 flex flex-col gap-3">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ваше имя"
                  className={inputCls}
                />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (___) ___-__-__"
                  inputMode="tel"
                  className={inputCls}
                />
                {deliveryType === "delivery" ? (
                  <label className="relative block">
                    <MapPin className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-cream/35" />
                    <input
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Адрес доставки"
                      className={`${inputCls} pl-11`}
                    />
                  </label>
                ) : (
                  <p className="rounded-2xl border border-line bg-panel px-4 py-3 text-xs leading-relaxed text-cream/60">
                    Самовывоз: г. Клин, ул. Карла Маркса, 8А. Заказ будет готов
                    через 30–40 минут.
                  </p>
                )}
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Комментарий к заказу (необязательно)"
                  rows={2}
                  className={`${inputCls} resize-none`}
                />

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setPaymentType("card")}
                    className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-sm font-bold transition ${
                      paymentType === "card"
                        ? "border-brand bg-brand/10 text-brand"
                        : "border-line bg-panel text-cream/60 hover:text-cream"
                    }`}
                  >
                    <CreditCard className="size-4.5" /> Картой
                  </button>
                  <button
                    onClick={() => setPaymentType("cash")}
                    className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-sm font-bold transition ${
                      paymentType === "cash"
                        ? "border-brand bg-brand/10 text-brand"
                        : "border-line bg-panel text-cream/60 hover:text-cream"
                    }`}
                  >
                    <Banknote className="size-4.5" /> Наличными
                  </button>
                </div>
              </div>
            </div>

            {/* footer */}
            <div className="border-t border-line px-5 py-4">
              <div className="flex flex-col gap-1.5 text-sm">
                <div className="flex justify-between text-cream/60">
                  <span>Сумма заказа</span>
                  <span className="font-bold text-cream">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-cream/60">
                  <span>Доставка</span>
                  <span className="font-bold text-cream">
                    {deliveryFee === 0 ? "Бесплатно" : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="mt-1 flex justify-between border-t border-dashed border-line pt-2.5 text-base">
                  <span className="font-bold">Итого</span>
                  <span className="font-display font-bold text-brand">
                    {formatPrice(grandTotal)}
                  </span>
                </div>
              </div>
              {error && (
                <p className="mt-2 rounded-xl bg-brand/10 px-3 py-2 text-xs font-semibold text-brand">
                  {error}
                </p>
              )}
              <button
                onClick={submit}
                disabled={!canSubmit}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="size-4.5 animate-spin" /> Отправляем…
                  </>
                ) : (
                  "Оформить заказ"
                )}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

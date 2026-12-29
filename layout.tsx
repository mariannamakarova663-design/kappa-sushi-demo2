import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Unbounded, Manrope } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";

const display = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
});

const sans = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Kappa Sushi — доставка суши, роллов и сетов в Клину",
  description:
    "Доставка японской кухни в Клину: роллы, суши, сеты, вок и многое другое. Работаем без выходных с 10:30 до 22:30.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className={`${display.variable} ${sans.variable}`}>
      <body className="bg-ink text-cream antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}

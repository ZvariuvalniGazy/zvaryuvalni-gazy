import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Analytics } from "@/components/Analytics";
import { GA_ID, SITE_URL } from "@/lib/company";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Зварювальні Гази — промислові та медичні гази, Харків", template: "%s — Зварювальні Гази" },
  description:
    "Зварювальні Гази — постачальник промислових і медичних газів, зварювального обладнання та витратних матеріалів у Харкові. Доставка балонів.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={manrope.variable}>
      <body className="font-sans">
        <Header />
        {children}
        <Footer />
        <Analytics gaId={GA_ID} />
      </body>
    </html>
  );
}

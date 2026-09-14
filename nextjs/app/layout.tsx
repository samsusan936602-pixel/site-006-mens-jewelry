import type { Metadata } from "next";
import { Sora, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ToastProvider } from "@/components/ui/Toast";

const displayFont = Sora({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const bodyFont = DM_Sans({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://qeloratrading.com"),
  title: "Qelora — Men's Jewelry & Accessories",
  description: "Refined jewelry and accessories for men who value craftsmanship over trends. Sterling silver, gold vermeil, and full-grain leather.",
  openGraph: { title: "Qelora — Men's Jewelry & Accessories", description: "Refined jewelry for the modern man.", type: "website", locale: "en_US" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)]">
        <ToastProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <CookieBanner />
          <div className="noise-overlay" />
        </ToastProvider>
      </body>
    </html>
  );
}

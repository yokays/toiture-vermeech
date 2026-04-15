import type { Metadata } from "next";
import { Oswald, Source_Sans_3 } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

// Titres : Oswald — impact, masculin
const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

// Corps : Source Sans 3 — lisible, professionnel
const source = Source_Sans_3({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-source",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Toiture Vermeech — Couvreur professionnel à Bruxelles",
  description:
    "Toiture Vermeech, couvreur à Watermael-Boitsfort. Charpente, tuiles, ardoises, zinc, toiture plate, bacs de corniche. Passion & Savoir-Faire Belge.",
  keywords: [
    "couvreur Bruxelles",
    "toiture Belgique",
    "bacs de corniche",
    "zinguerie",
    "charpente",
    "Watermael-Boitsfort",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr-BE" className={`${oswald.variable} ${source.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-noir">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/bacs-de-corniche", label: "Bacs de Corniche" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm border-b border-gris-clair">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.svg"
            alt="Toiture Vermeech"
            width={56}
            height={56}
            priority
            className="object-contain"
          />
          <span className="font-display text-xl sm:text-2xl uppercase tracking-wider text-noir">
            Toiture <span className="text-rouge">Vermeech</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-display uppercase text-sm tracking-wide transition-colors ${
                  active
                    ? "text-rouge"
                    : "text-noir hover:text-rouge"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href="mailto:VERMEECHTOITURE@GMAIL.com"
            className="bg-rouge text-white font-display uppercase tracking-wide text-sm px-5 py-2.5 rounded hover:bg-noir transition-colors"
          >
            Offre de prix
          </a>
        </nav>

        {/* Burger */}
        <button
          className="lg:hidden p-2"
          aria-label="Ouvrir le menu"
          onClick={() => setOpen((v) => !v)}
        >
          <div className="w-6 h-0.5 bg-noir mb-1.5" />
          <div className="w-6 h-0.5 bg-noir mb-1.5" />
          <div className="w-6 h-0.5 bg-noir" />
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="lg:hidden border-t border-gris-clair bg-white">
          <nav className="flex flex-col px-4 py-4 gap-3">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`font-display uppercase tracking-wide py-2 ${
                  pathname === link.href ? "text-rouge" : "text-noir"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="mailto:VERMEECHTOITURE@GMAIL.com"
              className="bg-rouge text-white font-display uppercase tracking-wide px-5 py-3 rounded text-center mt-2"
            >
              Offre de prix
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

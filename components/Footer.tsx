import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-noir text-white">
      {/* Bande drapeau belge décorative */}
      <div className="h-1 w-full flex">
        <div className="flex-1 bg-black" />
        <div className="flex-1 bg-or-belge" />
        <div className="flex-1 bg-rouge" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-4">
        {/* Col 1 — Logo + slogan */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image
              src="/logo.svg"
              alt="Toiture Vermeech"
              width={48}
              height={48}
              className="object-contain bg-white rounded p-1"
            />
            <span className="font-display text-xl uppercase tracking-wider">
              Toiture <span className="text-rouge">Vermeech</span>
            </span>
          </div>
          <p className="text-gris-moyen italic">
            Passion & Savoir-Faire Belge
          </p>
          <div className="flex gap-1 mt-4">
            <span className="inline-block w-8 h-5 bg-black border border-white/20" />
            <span className="inline-block w-8 h-5 bg-or-belge" />
            <span className="inline-block w-8 h-5 bg-rouge" />
          </div>
        </div>

        {/* Col 2 — Liens */}
        <div>
          <h4 className="font-display uppercase text-sm tracking-widest mb-4 text-rouge">
            Navigation
          </h4>
          <ul className="space-y-2 text-gris-clair">
            <li><Link href="/" className="hover:text-rouge">Accueil</Link></li>
            <li><Link href="/services" className="hover:text-rouge">Services</Link></li>
            <li><Link href="/bacs-de-corniche" className="hover:text-rouge">Bacs de Corniche</Link></li>
            <li><Link href="/realisations" className="hover:text-rouge">Réalisations</Link></li>
            <li><Link href="/contact" className="hover:text-rouge">Contact</Link></li>
          </ul>
        </div>

        {/* Col 3 — Coordonnées */}
        <div>
          <h4 className="font-display uppercase text-sm tracking-widest mb-4 text-rouge">
            Coordonnées
          </h4>
          <ul className="space-y-2 text-gris-clair">
            <li className="flex gap-2">
              <span>📍</span>
              <span>Avenue de la Tenderie 78<br />1170 Watermael-Boitsfort<br />Bruxelles, Belgique</span>
            </li>
            <li className="flex gap-2">
              <span>📧</span>
              <a href="mailto:VERMEECHTOITURE@GMAIL.com" className="hover:text-rouge break-all">
                VERMEECHTOITURE@GMAIL.com
              </a>
            </li>
            <li className="flex gap-2">
              <span>📞</span>
              <span className="text-gris-moyen">[À COMPLÉTER]</span>
            </li>
          </ul>
        </div>

        {/* Col 4 — Garanties */}
        <div>
          <h4 className="font-display uppercase text-sm tracking-widest mb-4 text-rouge">
            Nos garanties
          </h4>
          <ul className="space-y-2 text-gris-clair">
            <li>✓ Certifié belge</li>
            <li>✓ Offre de prix gratuite</li>
            <li>✓ Garantie décennale</li>
            <li>✓ Intervention rapide</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-center text-sm text-gris-moyen">
          © 2026 Toiture Vermeech — Tous droits réservés
        </div>
      </div>
    </footer>
  );
}

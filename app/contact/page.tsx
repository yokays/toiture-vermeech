import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Toiture Vermeech",
  description:
    "Contactez Toiture Vermeech à Watermael-Boitsfort. Offre de prix gratuite, intervention à Bruxelles, Brabant wallon et Brabant flamand.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-noir text-white py-20 border-b-4 border-rouge">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display uppercase tracking-[0.3em] text-rouge text-sm mb-3">
            Parlons de votre projet
          </p>
          <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wide mb-4">
            Contact
          </h1>
          <p className="text-lg text-gris-clair max-w-3xl mx-auto">
            Une question, un projet, une urgence ? Nous vous répondons rapidement.
          </p>
        </div>
      </section>

      {/* Contenu : formulaire + coordonnées */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10">
          {/* Formulaire (2/3) */}
          <div className="lg:col-span-2">
            <div className="bg-gris-clair p-8 rounded-lg">
              <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-wide mb-6">
                Envoyez-nous un message
              </h2>
              <ContactForm />
            </div>
          </div>

          {/* Coordonnées (1/3) */}
          <aside className="space-y-6">
            <div className="bg-noir text-white p-8 rounded-lg border-l-4 border-rouge">
              <h3 className="font-display uppercase tracking-widest text-sm text-rouge mb-4">
                Coordonnées
              </h3>
              <ul className="space-y-4 text-gris-clair">
                <li className="flex gap-3">
                  <span className="text-xl">📍</span>
                  <span>
                    Avenue de la Tenderie 78<br />
                    1170 Watermael-Boitsfort<br />
                    Bruxelles, Belgique
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-xl">📧</span>
                  <a
                    href="mailto:VERMEECHTOITURE@GMAIL.com"
                    className="hover:text-rouge break-all"
                  >
                    VERMEECHTOITURE@GMAIL.com
                  </a>
                </li>
                <li className="flex gap-3">
                  <span className="text-xl">📞</span>
                  <span className="text-gris-moyen italic">[À COMPLÉTER]</span>
                </li>
              </ul>
            </div>

            <div className="bg-gris-clair p-8 rounded-lg">
              <h3 className="font-display uppercase tracking-widest text-sm text-rouge mb-4">
                Zone d'intervention
              </h3>
              <p className="text-gris-moyen leading-relaxed">
                Bruxelles et sa périphérie, Brabant wallon, Brabant flamand.
              </p>
              <div className="mt-4 flex gap-1">
                <span className="inline-block w-6 h-4 bg-black" />
                <span className="inline-block w-6 h-4 bg-or-belge" />
                <span className="inline-block w-6 h-4 bg-rouge" />
              </div>
            </div>

            <div className="bg-rouge text-white p-8 rounded-lg">
              <h3 className="font-display uppercase tracking-widest text-sm mb-2">
                Urgence toiture ?
              </h3>
              <p className="mb-4">
                Infiltration, tempête, tuile cassée — nous intervenons rapidement.
              </p>
              <a
                href="mailto:VERMEECHTOITURE@GMAIL.com?subject=URGENCE%20toiture"
                className="inline-block bg-white text-rouge font-display uppercase tracking-wide text-sm px-5 py-2.5 rounded hover:bg-noir hover:text-white transition-colors"
              >
                Nous écrire
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Carte Google Maps */}
      <section className="bg-gris-clair pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-wide mb-6 flex items-center gap-3">
            <span className="belgian-flag" />
            Nous trouver
          </h2>
          <div className="aspect-[16/9] w-full rounded-lg overflow-hidden shadow-card border-4 border-white">
            <iframe
              title="Toiture Vermeech — Avenue de la Tenderie 78, Watermael-Boitsfort"
              src="https://www.google.com/maps?q=Avenue+de+la+Tenderie+78,+1170+Watermael-Boitsfort,+Belgique&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}

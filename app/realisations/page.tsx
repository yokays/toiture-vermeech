import type { Metadata } from "next";
import Image from "next/image";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Réalisations — Toiture Vermeech",
  description:
    "Découvrez les chantiers récents de Toiture Vermeech à Bruxelles : charpentes, couvertures en tuiles, ardoises, zinc, bacs de corniche.",
};

// Galerie de réalisations — placeholders Unsplash
const REALISATIONS = [
  {
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80",
    title: "Rénovation complète",
    category: "Charpente & tuiles",
    location: "Uccle",
  },
  {
    image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1200&q=80",
    title: "Toiture en ardoises naturelles",
    category: "Ardoises",
    location: "Watermael-Boitsfort",
  },
  {
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80",
    title: "Bacs de corniche en zinc",
    category: "Zinguerie",
    location: "Ixelles",
  },
  {
    image: "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1200&q=80",
    title: "Gouttières sur mesure",
    category: "Zinguerie",
    location: "Woluwe-Saint-Pierre",
  },
  {
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&q=80",
    title: "Toiture plate EPDM",
    category: "Étanchéité",
    location: "Bruxelles centre",
  },
  {
    image: "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1200&q=80",
    title: "Zinc joints debout",
    category: "Couverture",
    location: "Boitsfort",
  },
  {
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1200&q=80",
    title: "Charpente traditionnelle",
    category: "Charpente",
    location: "Rhode-Saint-Genèse",
  },
  {
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1200&q=80",
    title: "Lucarne rampante",
    category: "Menuiserie",
    location: "Auderghem",
  },
  {
    image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1200&q=80",
    title: "Faîtage & rives",
    category: "Zinguerie",
    location: "Watermael-Boitsfort",
  },
];

export default function RealisationsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-noir text-white py-20 border-b-4 border-rouge">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display uppercase tracking-[0.3em] text-rouge text-sm mb-3">
            Portfolio
          </p>
          <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wide mb-4">
            Nos réalisations
          </h1>
          <p className="text-lg text-gris-clair max-w-3xl mx-auto">
            Un aperçu de nos chantiers récents à Bruxelles et en périphérie.
            Chaque projet est unique, chaque toiture est traitée avec la même exigence.
          </p>
        </div>
      </section>

      {/* Galerie */}
      <section className="py-16 bg-gris-clair">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REALISATIONS.map((item, i) => (
              <article
                key={i}
                className="group bg-white rounded-lg overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-rouge text-white px-3 py-1 text-xs font-display uppercase tracking-wider">
                    {item.category}
                  </div>
                </div>
                <div className="p-6 border-t-2 border-transparent group-hover:border-rouge transition-colors">
                  <h3 className="font-display uppercase text-lg tracking-wide mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gris-moyen text-sm flex items-center gap-1">
                    <span>📍</span> {item.location}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-wide mb-6">
            Votre toiture sera la prochaine
          </h2>
          <p className="text-lg text-gris-moyen mb-8">
            Confiez votre projet à une équipe passionnée. Offre de prix gratuite et sans engagement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton
              href="mailto:VERMEECHTOITURE@GMAIL.com?subject=Demande%20d%27offre%20de%20prix"
              external
            >
              Demander un devis gratuit
            </CTAButton>
            <CTAButton href="/contact" variant="dark">
              Nous contacter
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}

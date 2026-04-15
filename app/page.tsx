import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Toiture Vermeech — Couvreur de confiance à Bruxelles",
  description:
    "Couvreur professionnel à Watermael-Boitsfort. Charpente, tuiles, ardoises, zinc, toiture plate, bacs de corniche. Offre de prix gratuite, garantie décennale.",
};

// Icônes SVG inline pour garder zéro dépendance
const IconCharpente = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 12L12 4l9 8M5 10v10h14V10" />
  </svg>
);
const IconTuiles = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 10l9-6 9 6M3 14l9-6 9 6M3 18l9-6 9 6" />
  </svg>
);
const IconZinc = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16v4H4zM6 8v12M18 8v12M6 16h12" />
  </svg>
);

const TRUST_BADGES = [
  { icon: "🇧🇪", label: "Certifié belge" },
  { icon: "📋", label: "Offre de prix gratuite" },
  { icon: "🛡️", label: "Garantie décennale" },
  { icon: "⚡", label: "Intervention rapide" },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Bandeau de confiance */}
      <section className="bg-noir text-white border-y-2 border-rouge">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {TRUST_BADGES.map((badge) => (
            <div key={badge.label} className="flex items-center justify-center gap-3 text-center">
              <span className="text-2xl">{badge.icon}</span>
              <span className="font-display uppercase text-sm tracking-wider">
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Présentation rapide */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="belgian-flag inline-block mb-4" />
          <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-wide mb-6">
            L'artisanat belge <span className="text-rouge">au service de votre toit</span>
          </h2>
          <p className="text-lg text-gris-moyen leading-relaxed">
            Depuis des générations, <strong>Toiture Vermeech</strong> accompagne les propriétaires bruxellois
            dans la construction, la rénovation et l'entretien de leur toiture. De la charpente traditionnelle
            aux bacs de corniche sur mesure, nous mettons notre passion et notre savoir-faire au service de
            chaque chantier, avec une exigence de qualité 100% belge.
          </p>
        </div>
      </section>

      {/* Nos services — aperçu 3 cards */}
      <section className="py-20 bg-gris-clair">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-display uppercase tracking-[0.3em] text-rouge text-sm mb-3">
              Nos prestations
            </p>
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-wide">
              Ce que nous faisons
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <ServiceCard
              icon={<IconCharpente />}
              title="Charpente"
              description="Charpentes traditionnelles et industrielles. Construction, rénovation et traitement fongicide/insecticide de votre ossature bois."
            />
            <ServiceCard
              icon={<IconTuiles />}
              title="Couverture"
              description="Tuiles, ardoises naturelles ou artificielles, zinc à joints debout. Pose, remplacement et entretien par des artisans certifiés."
            />
            <ServiceCard
              icon={<IconZinc />}
              title="Zinguerie"
              description="Gouttières, descentes d'eau, bacs de corniche, solins, faîtages. Protection durable et finition esthétique de votre toiture."
            />
          </div>

          <div className="text-center mt-12">
            <CTAButton href="/services" variant="dark">
              Voir tous nos services
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Mise en avant Bacs de Corniche */}
      <section className="relative py-20 bg-noir text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=2000&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-display uppercase tracking-[0.3em] text-rouge text-sm mb-3">
              Notre spécialité
            </p>
            <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-wide mb-6">
              Bacs de <span className="text-rouge">Corniche</span>
            </h2>
            <p className="text-lg text-gris-clair leading-relaxed mb-8">
              Le bac de corniche est la signature d'une toiture bien finie. Mesurés, découpés
              et posés sur mesure par nos zingueurs, nos bacs de corniche en zinc, aluminium
              ou cuivre protègent votre sablière et subliment votre façade.
            </p>
            <ul className="space-y-3 mb-8 text-gris-clair">
              <li className="flex gap-3">
                <span className="text-rouge font-bold">✓</span>
                Découpe sur mesure en atelier
              </li>
              <li className="flex gap-3">
                <span className="text-rouge font-bold">✓</span>
                Compatibles toutes tuiles et ardoises
              </li>
              <li className="flex gap-3">
                <span className="text-rouge font-bold">✓</span>
                Garantie d'étanchéité
              </li>
            </ul>
            <CTAButton href="/bacs-de-corniche">
              Découvrir nos bacs de corniche
            </CTAButton>
          </div>

          <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1200&q=80"
              alt="Bac de corniche en zinc"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-wide mb-6">
            Un projet de toiture ?
          </h2>
          <p className="text-lg text-gris-moyen mb-8">
            Contactez-nous pour une <strong>offre de prix gratuite</strong>. Nous intervenons sur
            Bruxelles, le Brabant wallon et le Brabant flamand.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton
              href="mailto:VERMEECHTOITURE@GMAIL.com?subject=Demande%20d%27offre%20de%20prix"
              external
            >
              Nous écrire maintenant
            </CTAButton>
            <CTAButton href="/contact" variant="dark">
              Formulaire de contact
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}

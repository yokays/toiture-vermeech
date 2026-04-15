import type { Metadata } from "next";
import ServiceCard from "@/components/ServiceCard";
import ServiceIcon from "@/components/ServiceIcon";
import CTAButton from "@/components/CTAButton";
import { getServicesByCategory } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services — Toiture Vermeech | Couvreur Bruxelles",
  description:
    "Tous nos services de toiture à Bruxelles : charpente, couverture (tuiles, ardoises, zinc), toiture plate, zinguerie, entretien, menuiserie extérieure. Cliquez pour en savoir plus.",
  keywords: [
    "couvreur Bruxelles",
    "services toiture",
    "charpentier Belgique",
    "zinguerie",
    "rénovation toiture",
  ],
};

export default function ServicesPage() {
  const byCategory = getServicesByCategory();

  return (
    <>
      {/* Header de page */}
      <section className="bg-noir text-white py-20 border-b-4 border-rouge">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display uppercase tracking-[0.3em] text-rouge text-sm mb-3">
            Toiture Vermeech
          </p>
          <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wide mb-4">
            Nos Services
          </h1>
          <p className="text-lg text-gris-clair max-w-3xl mx-auto">
            De la charpente à la zinguerie, nous maîtrisons l'ensemble des métiers de la toiture.
            <br className="hidden sm:block" />
            <strong className="text-white">Cliquez sur chaque service</strong> pour découvrir tous les détails.
          </p>
        </div>
      </section>

      {/* Catégories */}
      {Object.entries(byCategory).map(([category, services], idx) => (
        <section
          key={category}
          className={idx % 2 === 0 ? "bg-white py-16" : "bg-gris-clair py-16"}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-10">
              <span className="belgian-flag" />
              <h2 className="font-display text-2xl sm:text-4xl uppercase tracking-wide">
                {category}
              </h2>
              <div className="flex-1 h-0.5 bg-rouge" />
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <ServiceCard
                  key={service.slug}
                  icon={<ServiceIcon name={service.icon} />}
                  title={service.title}
                  description={service.short}
                  href={`/services/${service.slug}`}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA final */}
      <section className="bg-noir text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-wide mb-6">
            Un projet en tête ?
          </h2>
          <p className="text-lg text-gris-clair mb-8">
            Chaque toiture est unique. Parlons de votre projet pour vous proposer
            la solution la mieux adaptée.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton
              href="mailto:VERMEECHTOITURE@GMAIL.com?subject=Demande%20d%27offre%20de%20prix"
              external
            >
              Demander un devis gratuit
            </CTAButton>
            <CTAButton href="/contact" variant="outline">
              Formulaire de contact
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}

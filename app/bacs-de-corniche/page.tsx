import type { Metadata } from "next";
import Image from "next/image";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Bacs de Corniche — Toiture Vermeech",
  description:
    "Bacs de corniche sur mesure à Bruxelles. Zinc, aluminium, cuivre, acier. Pose par zingueurs expérimentés, garantie d'étanchéité.",
};

// Matériaux disponibles
const MATERIAUX = [
  {
    name: "Zinc naturel",
    description: "Patine gris anthracite avec le temps. Durée de vie exceptionnelle, entretien minimal.",
    color: "#5a6168",
    textColor: "text-white",
  },
  {
    name: "Zinc prélaqué",
    description: "Coloris RAL au choix pour s'harmoniser avec votre façade. Finition homogène.",
    color: "#2c3e50",
    textColor: "text-white",
  },
  {
    name: "Aluminium laqué",
    description: "Léger, résistant à la corrosion, large choix de teintes. Excellent rapport qualité-prix.",
    color: "#95a5a6",
    textColor: "text-white",
  },
  {
    name: "Cuivre",
    description: "Premium. Patine verte signature au fil du temps, longévité supérieure à 100 ans.",
    color: "#b87333",
    textColor: "text-white",
  },
  {
    name: "Acier galvanisé",
    description: "Solide et économique. Traitement anti-corrosion pour une durabilité accrue.",
    color: "#7f8c8d",
    textColor: "text-white",
  },
];

// Avantages
const AVANTAGES = [
  {
    title: "Mesure & découpe sur mesure",
    description: "Chaque bac est fabriqué en atelier selon les dimensions exactes de votre toiture.",
    icon: "📐",
  },
  {
    title: "Zingueurs expérimentés",
    description: "Nos poseurs maîtrisent toutes les techniques d'assemblage et d'étanchéité.",
    icon: "🔨",
  },
  {
    title: "Compatible toutes toitures",
    description: "Tuiles plates, mécaniques, ardoises naturelles ou artificielles, zinc.",
    icon: "🏠",
  },
  {
    title: "Garantie d'étanchéité",
    description: "Finitions soignées et pose durable — nous garantissons l'étanchéité de l'ouvrage.",
    icon: "💧",
  },
  {
    title: "Niveau de finition belge",
    description: "Le souci du détail qui fait la différence, pour une toiture impeccable.",
    icon: "🇧🇪",
  },
];

// Galerie de réalisations — placeholders
const GALERIE = [
  "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=800&q=80",
];

export default function BacsDeCornichePage() {
  return (
    <>
      {/* Header de page — premium */}
      <section className="relative bg-noir text-white py-28 overflow-hidden border-b-4 border-rouge">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=2000&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display uppercase tracking-[0.3em] text-rouge text-sm mb-3">
            Notre spécialité
          </p>
          <h1 className="font-display text-5xl sm:text-7xl uppercase tracking-wide mb-6">
            Bacs de Corniche
          </h1>
          <p className="text-xl sm:text-2xl font-sans italic text-gris-clair">
            Finition parfaite. Protection durable. Esthétique belge.
          </p>
          <div className="mt-8 inline-flex items-center gap-2">
            <span className="belgian-flag" />
          </div>
        </div>
      </section>

      {/* Section 1 — Qu'est-ce qu'un bac de corniche ? */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-display uppercase tracking-[0.3em] text-rouge text-sm mb-3">
              Définition
            </p>
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-wide mb-6">
              Qu'est-ce qu'un <span className="text-rouge">bac de corniche</span> ?
            </h2>
            <p className="text-lg text-gris-moyen leading-relaxed mb-4">
              Le <strong>bac de corniche</strong> (ou <strong>bac d'égout</strong>) est un élément
              de zinguerie placé en bas de pente de toiture. Il assure la transition entre la
              toiture et la gouttière, tout en protégeant la <strong>sablière</strong> de l'humidité.
            </p>
            <p className="text-lg text-gris-moyen leading-relaxed">
              Au-delà de son rôle technique, le bac de corniche donne une <strong>finition
              esthétique soignée</strong> à l'ensemble de la toiture. C'est la signature d'un
              travail de couvreur abouti.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1200&q=80"
              alt="Bac de corniche en zinc posé en bas de toiture"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Section 2 — Matériaux disponibles */}
      <section className="py-20 bg-gris-clair">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-display uppercase tracking-[0.3em] text-rouge text-sm mb-3">
              Matériaux
            </p>
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-wide">
              Nos matériaux disponibles
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MATERIAUX.map((mat) => (
              <div
                key={mat.name}
                className="group rounded-lg overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`h-40 flex items-center justify-center ${mat.textColor}`}
                  style={{ backgroundColor: mat.color }}
                >
                  <span className="font-display uppercase tracking-widest text-lg">
                    {mat.name}
                  </span>
                </div>
                <div className="bg-white p-6 border-t-2 border-transparent group-hover:border-rouge transition-colors">
                  <p className="text-gris-moyen leading-relaxed">{mat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Pourquoi Vermeech ? */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-display uppercase tracking-[0.3em] text-rouge text-sm mb-3">
              Notre savoir-faire
            </p>
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-wide">
              Pourquoi choisir <span className="text-rouge">Vermeech</span> ?
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {AVANTAGES.map((item) => (
              <div
                key={item.title}
                className="bg-gris-clair p-8 rounded-lg border-l-4 border-rouge hover:bg-noir hover:text-white transition-colors duration-300"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-display uppercase text-lg tracking-wide mb-2">
                  {item.title}
                </h3>
                <p className="opacity-80 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — Galerie */}
      <section className="py-20 bg-gris-clair">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-display uppercase tracking-[0.3em] text-rouge text-sm mb-3">
              Nos chantiers
            </p>
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-wide">
              Nos réalisations
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {GALERIE.map((src, i) => (
              <div
                key={i}
                className="relative aspect-square rounded-lg overflow-hidden shadow-card group"
              >
                <Image
                  src={src}
                  alt={`Réalisation bac de corniche ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white font-display uppercase tracking-wider text-sm">
                    Chantier {i + 1}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-noir text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-wide mb-6">
            Demandez votre <span className="text-rouge">offre de prix</span>
          </h2>
          <p className="text-lg text-gris-clair mb-8">
            Chaque bac de corniche est unique. Envoyez-nous les dimensions
            et le style souhaité, nous vous proposons un devis détaillé sous quelques jours.
          </p>
          <CTAButton
            href="mailto:VERMEECHTOITURE@GMAIL.com?subject=Demande%20d%27offre%20pour%20bacs%20de%20corniche"
            external
          >
            Demander un devis pour vos bacs de corniche
          </CTAButton>
        </div>
      </section>
    </>
  );
}

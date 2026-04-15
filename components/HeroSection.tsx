import Image from "next/image";
import CTAButton from "./CTAButton";

/**
 * Hero plein écran avec texture toiture sombre,
 * logo centré en grand avec animation d'entrée,
 * accroche + CTA rouge.
 */
export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] roof-texture flex items-center justify-center text-white overflow-hidden">
      {/* Bande drapeau belge verticale décorative */}
      <div className="hidden md:flex absolute top-0 right-8 flex-col h-full w-2 opacity-70">
        <div className="flex-1 bg-black" />
        <div className="flex-1 bg-or-belge" />
        <div className="flex-1 bg-rouge" />
      </div>

      <div className="max-w-5xl mx-auto px-4 text-center py-20">
        {/* Logo animé */}
        <div className="flex justify-center mb-8 animate-logo-in">
          <div className="bg-white/5 backdrop-blur-sm rounded-full p-6 border border-white/10">
            <Image
              src="/logo.svg"
              alt="Toiture Vermeech"
              width={180}
              height={180}
              priority
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Accroche */}
        <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl uppercase tracking-wide mb-4 animate-fade-in-up">
          Votre couvreur
          <br />
          <span className="text-rouge">de confiance</span> à Bruxelles
        </h1>

        <p className="font-sans text-lg sm:text-xl text-gris-clair italic mb-10 animate-fade-in">
          Passion & Savoir-Faire Belge depuis des générations
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
          <CTAButton
            href="mailto:VERMEECHTOITURE@GMAIL.com?subject=Demande%20d%27offre%20de%20prix"
            external
          >
            Demander un devis gratuit
          </CTAButton>
          <CTAButton href="/services" variant="outline">
            Découvrir nos services
          </CTAButton>
        </div>

        {/* Drapeau belge décoratif */}
        <div className="mt-12 flex items-center justify-center gap-2 text-sm uppercase tracking-widest text-gris-moyen">
          <span className="belgian-flag" />
          <span>Fabriqué en Belgique</span>
          <span className="belgian-flag" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}

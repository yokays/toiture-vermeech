import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTAButton from "@/components/CTAButton";
import ServiceCard from "@/components/ServiceCard";
import ServiceIcon from "@/components/ServiceIcon";
import {
  SERVICES,
  getServiceBySlug,
  getAllSlugs,
} from "@/lib/services";

type Params = { slug: string };

// Pré-génération statique de toutes les pages service (SEO + perf)
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

// SEO : metadata dynamique par service
export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const service = getServiceBySlug(params.slug);
  if (!service) return { title: "Service introuvable — Toiture Vermeech" };

  return {
    title: service.seoTitle,
    description: service.metaDesc,
    keywords: service.keywords,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.metaDesc,
      url: `/services/${service.slug}`,
      type: "article",
      locale: "fr_BE",
      images: [{ url: service.image, width: 1200, height: 800, alt: service.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.metaDesc,
      images: [service.image],
    },
  };
}

export default function ServiceDetailPage({ params }: { params: Params }) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  // Services connexes : 3 autres services de la même catégorie
  const related = SERVICES.filter(
    (s) => s.category === service.category && s.slug !== service.slug,
  ).slice(0, 3);

  // JSON-LD Service schema (SEO : rich results Google)
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDesc,
    provider: {
      "@type": "RoofingContractor",
      name: "Toiture Vermeech",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Avenue de la Tenderie 78",
        postalCode: "1170",
        addressLocality: "Watermael-Boitsfort",
        addressCountry: "BE",
      },
      email: "VERMEECHTOITURE@GMAIL.com",
      areaServed: ["Bruxelles", "Brabant wallon", "Brabant flamand"],
    },
    serviceType: service.category,
    areaServed: { "@type": "AdministrativeArea", name: "Bruxelles-Capitale" },
  };

  // JSON-LD FAQPage si on a des FAQ
  const faqSchema = service.faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  // Breadcrumb JSON-LD
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      {/* Données structurées — boost SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Hero */}
      <section className="relative bg-noir text-white py-24 overflow-hidden border-b-4 border-rouge">
        <div className="absolute inset-0 opacity-30">
          <Image
            src={service.image}
            alt=""
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Fil d'Ariane */}
          <nav className="text-sm text-gris-clair mb-6" aria-label="Fil d'Ariane">
            <Link href="/" className="hover:text-rouge">Accueil</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-rouge">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{service.title}</span>
          </nav>

          <p className="font-display uppercase tracking-[0.3em] text-rouge text-sm mb-3">
            {service.category}
          </p>
          <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wide mb-6">
            {service.title}
          </h1>
          <p className="text-lg sm:text-xl text-gris-clair max-w-3xl">
            {service.intro}
          </p>
          <div className="mt-8">
            <CTAButton
              href={`mailto:VERMEECHTOITURE@GMAIL.com?subject=${encodeURIComponent(
                `Demande d'offre : ${service.title}`,
              )}`}
              external
            >
              Demander un devis pour ce service
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Corps : points clés + contenu */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-12">
          {/* Contenu principal */}
          <article className="lg:col-span-2 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide">
              Notre approche
            </h2>
            {service.content.map((p, i) => (
              <p key={i} className="text-lg text-gris-moyen leading-relaxed">
                {p}
              </p>
            ))}

            {service.faq.length > 0 && (
              <div className="mt-12">
                <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide mb-6">
                  Questions fréquentes
                </h2>
                <div className="space-y-5">
                  {service.faq.map((item, i) => (
                    <details
                      key={i}
                      className="group bg-gris-clair rounded-lg p-6 border-l-4 border-rouge"
                    >
                      <summary className="font-display uppercase tracking-wide cursor-pointer text-noir flex justify-between items-center">
                        {item.q}
                        <span className="text-rouge text-2xl group-open:rotate-45 transition-transform">
                          +
                        </span>
                      </summary>
                      <p className="mt-4 text-gris-moyen leading-relaxed">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Aside : points clés + CTA */}
          <aside className="space-y-6">
            {service.points.length > 0 && (
              <div className="bg-noir text-white p-8 rounded-lg border-l-4 border-rouge">
                <h3 className="font-display uppercase tracking-widest text-sm text-rouge mb-5">
                  Points clés
                </h3>
                <ul className="space-y-3">
                  {service.points.map((point, i) => (
                    <li key={i} className="flex gap-3 text-gris-clair">
                      <span className="text-rouge font-bold flex-shrink-0">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-rouge text-white p-8 rounded-lg">
              <h3 className="font-display uppercase tracking-widest text-sm mb-2">
                Offre de prix gratuite
              </h3>
              <p className="mb-4 text-white/90">
                Étude et devis sans engagement pour votre projet.
              </p>
              <a
                href={`mailto:VERMEECHTOITURE@GMAIL.com?subject=${encodeURIComponent(
                  `Demande d'offre : ${service.title}`,
                )}`}
                className="inline-block bg-white text-rouge font-display uppercase tracking-wide text-sm px-5 py-2.5 rounded hover:bg-noir hover:text-white transition-colors"
              >
                Nous écrire
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Services connexes */}
      {related.length > 0 && (
        <section className="py-16 bg-gris-clair border-t border-gris-clair">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-10">
              <span className="belgian-flag" />
              <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-wide">
                Services connexes
              </h2>
              <div className="flex-1 h-0.5 bg-rouge" />
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((s) => (
                <ServiceCard
                  key={s.slug}
                  icon={<ServiceIcon name={s.icon} />}
                  title={s.title}
                  description={s.short}
                  href={`/services/${s.slug}`}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA final */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-wide mb-6">
            {service.title} — <span className="text-rouge">votre projet</span>
          </h2>
          <p className="text-lg text-gris-moyen mb-8">
            Contactez-nous pour une étude personnalisée et un devis détaillé, gratuit et sans engagement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton
              href={`mailto:VERMEECHTOITURE@GMAIL.com?subject=${encodeURIComponent(
                `Demande d'offre : ${service.title}`,
              )}`}
              external
            >
              Demander un devis
            </CTAButton>
            <CTAButton href="/services" variant="dark">
              Retour aux services
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}

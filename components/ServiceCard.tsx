import Link from "next/link";

type Props = {
  icon: React.ReactNode;
  title: string;
  description: string;
  /** URL de la page dédiée. Si fourni, la card devient cliquable. */
  href?: string;
};

/**
 * Card de service avec icône, titre et description.
 * Hover : légère élévation + bordure rouge.
 * Si `href` est fourni, toute la card devient un lien (SEO-friendly).
 */
export default function ServiceCard({ icon, title, description, href }: Props) {
  const inner = (
    <div className="h-full group bg-white border-2 border-gris-clair rounded-lg p-6 shadow-card hover:shadow-card-hover hover:border-rouge transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <div className="w-14 h-14 flex items-center justify-center rounded bg-gris-clair group-hover:bg-rouge group-hover:text-white text-rouge transition-colors duration-300 mb-4">
        {icon}
      </div>
      <h3 className="font-display uppercase text-xl tracking-wide mb-2 text-noir">
        {title}
      </h3>
      <p className="text-gris-moyen leading-relaxed flex-1">{description}</p>
      {href && (
        <span className="inline-flex items-center gap-2 mt-4 font-display uppercase text-sm tracking-wider text-rouge group-hover:gap-3 transition-all">
          En savoir plus
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full focus:outline-none focus:ring-2 focus:ring-rouge rounded-lg">
        {inner}
      </Link>
    );
  }
  return inner;
}

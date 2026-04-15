import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "dark";
  external?: boolean;
  className?: string;
};

/**
 * Bouton CTA générique, utilisé partout sur le site.
 * - primary : rouge Vermeech (par défaut), devient noir au survol
 * - outline : bordure blanche sur fond sombre
 * - dark    : noir, devient rouge au survol
 */
export default function CTAButton({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: Props) {
  const base =
    "inline-flex items-center justify-center px-8 py-4 font-display uppercase tracking-wider text-sm rounded transition-colors duration-300";

  const variants: Record<string, string> = {
    primary: "bg-rouge text-white hover:bg-noir",
    outline: "border-2 border-white text-white hover:bg-white hover:text-noir",
    dark: "bg-noir text-white hover:bg-rouge",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

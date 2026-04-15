import type { ServiceIconKey } from "@/lib/services";

/**
 * Bibliothèque centrale d'icônes SVG pour les services.
 * Référencée par clé dans lib/services.ts — zéro dépendance.
 */
const ICONS: Record<ServiceIconKey, React.ReactNode> = {
  charpente: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12L12 4l9 8" /><path d="M5 10v10h14V10" /><path d="M9 20v-6h6v6" />
    </svg>
  ),
  industrielle: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12l10-8 10 8" /><path d="M6 12v8h12v-8" /><path d="M12 4v16" />
    </svg>
  ),
  traitement: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 2l6 6-7 7-6-1 1-6 6-6z" /><path d="M14 8l7 7-3 3-7-7" />
    </svg>
  ),
  tuiles: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10l9-6 9 6" /><path d="M3 14l9-6 9 6" /><path d="M3 18l9-6 9 6" />
    </svg>
  ),
  ardoiseNat: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 3v18" />
    </svg>
  ),
  ardoiseArt: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 15h18M15 3v18" />
    </svg>
  ),
  zinc: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16v4H4z" /><path d="M6 8v12M12 8v12M18 8v12" />
    </svg>
  ),
  epdm: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="8" width="18" height="10" rx="1" /><path d="M7 8v-2M17 8v-2" />
    </svg>
  ),
  bitume: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 17h18M3 13h18M3 9h18M3 5h18" />
    </svg>
  ),
  isolation: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6c3 0 3 3 6 3s3-3 6-3 3 3 6 3" /><path d="M3 12c3 0 3 3 6 3s3-3 6-3 3 3 6 3" /><path d="M3 18c3 0 3 3 6 3s3-3 6-3 3 3 6 3" />
    </svg>
  ),
  etancheite: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v6l4 4-4 4v6M8 10l4 4M16 10l-4 4" />
    </svg>
  ),
  gouttiere: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8h18l-2 6H5z" /><path d="M12 14v6" />
    </svg>
  ),
  descente: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 3h4v18h-4z" /><path d="M8 21l4 3 4-3" />
    </svg>
  ),
  bac: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12l10-8 10 8" /><path d="M4 12v2h16v-2" /><path d="M4 14l-1 4h18l-1-4" />
    </svg>
  ),
  solin: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 18L12 6l9 12" /><rect x="10" y="10" width="4" height="6" />
    </svg>
  ),
  faitage: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 18L12 6l9 12" /><path d="M12 6v-3" />
    </svg>
  ),
  nettoyage: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21l6-6" /><path d="M14 4l6 6-8 8-6-6z" />
    </svg>
  ),
  urgence: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2L3 14h7l-1 8 10-12h-7z" />
    </svg>
  ),
  inspection: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" /><path d="M21 21l-5-5" />
    </svg>
  ),
  remplacement: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 019-9 9 9 0 016.4 2.6L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 01-9 9 9 9 0 01-6.4-2.6L3 16" /><path d="M3 21v-5h5" />
    </svg>
  ),
  lucarne: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 20L12 4l9 16" /><rect x="9" y="12" width="6" height="8" />
    </svg>
  ),
  velux: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="1" /><path d="M4 12h16M12 4v16" />
    </svg>
  ),
  coyau: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 20L12 4l10 16" /><path d="M2 20h20" />
    </svg>
  ),
};

export default function ServiceIcon({ name }: { name: ServiceIconKey }) {
  return <>{ICONS[name]}</>;
}

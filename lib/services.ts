/**
 * Source unique de vérité pour tous les services Vermeech.
 * Utilisée par /services (liste) et /services/[slug] (pages dédiées).
 *
 * Chaque service a :
 * - slug       : identifiant URL (kebab-case)
 * - title      : titre affiché
 * - category   : nom de la catégorie parente
 * - short      : description courte pour les cards + meta description
 * - icon       : identifiant SVG (voir iconMap dans services/page.tsx)
 * - image      : image hero pour la page dédiée
 * - seoTitle   : <title> de la page (optimisé SEO)
 * - metaDesc   : <meta description> (150–160 car.)
 * - keywords   : mots-clés SEO pertinents
 * - intro      : paragraphe d'intro sur la page dédiée
 * - points     : liste à puces (avantages, techniques, matériaux…)
 * - content    : paragraphes détaillés pour le corps de la page
 * - faq        : questions/réponses pour SEO long tail
 */

export type Service = {
  slug: string;
  title: string;
  category: string;
  short: string;
  icon: ServiceIconKey;
  image: string;
  seoTitle: string;
  metaDesc: string;
  keywords: string[];
  intro: string;
  points: string[];
  content: string[];
  faq: { q: string; a: string }[];
};

export type ServiceIconKey =
  | "charpente"
  | "industrielle"
  | "traitement"
  | "tuiles"
  | "ardoiseNat"
  | "ardoiseArt"
  | "zinc"
  | "epdm"
  | "bitume"
  | "isolation"
  | "etancheite"
  | "gouttiere"
  | "descente"
  | "bac"
  | "solin"
  | "faitage"
  | "nettoyage"
  | "urgence"
  | "inspection"
  | "remplacement"
  | "lucarne"
  | "velux"
  | "coyau";

export const SERVICES: Service[] = [
  // ============ CHARPENTE & STRUCTURE ============
  {
    slug: "charpente-traditionnelle",
    title: "Charpente traditionnelle",
    category: "Charpente & Structure",
    short: "Construction et rénovation de charpentes en bois massif, selon les règles de l'art.",
    icon: "charpente",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Charpente traditionnelle Bruxelles — Toiture Vermeech",
    metaDesc: "Charpentier à Bruxelles : construction et rénovation de charpentes traditionnelles en bois massif. Chêne, sapin, douglas. Devis gratuit.",
    keywords: ["charpente traditionnelle Bruxelles", "charpentier Belgique", "charpente bois massif", "rénovation charpente"],
    intro: "La charpente traditionnelle est l'ossature en bois massif qui soutient votre toiture. Chez Toiture Vermeech, nous la concevons et la restaurons selon les techniques éprouvées de la charpenterie belge.",
    points: [
      "Bois de qualité : chêne, sapin du Nord, douglas local",
      "Assemblages tenon-mortaise, chevilles bois",
      "Calculs de charge selon normes belges (NBN)",
      "Restauration de charpentes anciennes (maisons de caractère)",
      "Création de combles aménageables",
    ],
    content: [
      "La charpente traditionnelle se distingue par ses pièces de bois massives (arbalétriers, entraits, poinçons, pannes) assemblées selon des techniques séculaires. Elle offre une grande liberté d'aménagement des combles et une durée de vie exceptionnelle — certaines charpentes belges centenaires sont toujours en parfait état.",
      "Nous intervenons aussi bien sur des constructions neuves que sur des rénovations de maisons anciennes à Bruxelles, Watermael-Boitsfort, Ixelles et dans toute la périphérie. Chaque chantier commence par une étude de structure et un dimensionnement précis.",
      "La pose est réalisée par nos charpentiers expérimentés, dans le respect des normes belges et avec un soin particulier apporté aux finitions visibles.",
    ],
    faq: [
      { q: "Quelle est la durée de vie d'une charpente traditionnelle ?", a: "Correctement traitée et ventilée, une charpente traditionnelle en chêne dépasse facilement 100 ans. Les charpentes en résineux (sapin, douglas) traitées atteignent 60 à 80 ans." },
      { q: "Peut-on aménager les combles sous une charpente traditionnelle ?", a: "Oui, c'est même l'un de ses principaux avantages par rapport aux fermettes industrielles. Nous pouvons adapter ou renforcer la structure pour créer un espace habitable." },
    ],
  },
  {
    slug: "charpente-industrielle",
    title: "Charpente industrielle",
    category: "Charpente & Structure",
    short: "Fermettes préfabriquées, ossature légère pour constructions neuves ou extensions.",
    icon: "industrielle",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Charpente industrielle à fermettes Bruxelles — Vermeech",
    metaDesc: "Pose de charpentes industrielles (fermettes) à Bruxelles. Solution économique et rapide pour constructions neuves. Devis gratuit.",
    keywords: ["charpente industrielle", "fermettes Bruxelles", "charpente préfabriquée", "charpente économique"],
    intro: "La charpente industrielle, ou charpente à fermettes, est une solution économique et rapide pour les constructions neuves. Préfabriquée en usine, elle est posée en quelques jours.",
    points: [
      "Fermettes préfabriquées en sapin traité",
      "Pose rapide (1 à 2 jours)",
      "Coût maîtrisé, idéal pour budget serré",
      "Grandes portées sans appui intermédiaire",
      "Conforme normes belges",
    ],
    content: [
      "La charpente à fermettes se compose de triangles de bois assemblés par connecteurs métalliques. Fabriquée sur mesure en atelier, elle est livrée prête à poser — un gain de temps considérable par rapport à une charpente traditionnelle.",
      "Elle convient particulièrement aux villas, pavillons et extensions où l'aménagement des combles n'est pas prévu. Pour un projet d'aménagement ultérieur, des fermettes dites « à combles aménageables » existent également.",
    ],
    faq: [
      { q: "Fermettes ou charpente traditionnelle : laquelle choisir ?", a: "Fermettes : plus rapide, plus économique, idéal en neuf sans aménagement des combles. Traditionnelle : plus durable, combles habitables, esthétique apparente — idéal en rénovation patrimoniale." },
    ],
  },
  {
    slug: "traitement-charpente",
    title: "Traitement de charpente",
    category: "Charpente & Structure",
    short: "Traitement fongicide et insecticide, protection longue durée de votre ossature bois.",
    icon: "traitement",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Traitement charpente Bruxelles — Anti-termite, anti-vrillette",
    metaDesc: "Traitement fongicide et insecticide de charpente à Bruxelles. Protection contre capricornes, vrillettes, termites, champignons. Garantie 10 ans.",
    keywords: ["traitement charpente", "anti-termite Bruxelles", "vrillette capricorne", "traitement bois toiture"],
    intro: "Les insectes xylophages (capricorne, vrillette, lyctus) et les champignons (mérule) peuvent ruiner une charpente en quelques années. Nous traitons votre bois en curatif ou préventif.",
    points: [
      "Diagnostic gratuit (sondage, écoute)",
      "Traitement par injection sous pression",
      "Pulvérisation et badigeonnage",
      "Produits certifiés CTB-P+",
      "Garantie décennale",
    ],
    content: [
      "Un traitement efficace commence par un diagnostic précis. Nous identifions les insectes présents (capricornes laissent de grosses galeries ovales, vrillettes des petits trous ronds) et l'état d'avancement de l'infestation.",
      "Le traitement combine injection sous pression dans le bois (pour atteindre le cœur des poutres), pulvérisation en surface et, si nécessaire, remplacement des pièces trop abîmées.",
    ],
    faq: [
      { q: "Comment savoir si ma charpente est attaquée ?", a: "Petits trous ronds + sciure = vrillettes. Trous ovales + bruit de grignotage la nuit = capricornes. Filaments blancs + bois qui s'effrite = mérule (urgent)." },
    ],
  },

  // ============ COUVERTURE TUILES & ARDOISES ============
  {
    slug: "toiture-tuiles",
    title: "Toiture en tuiles",
    category: "Couverture tuiles & ardoises",
    short: "Pose, remplacement, entretien (tuiles plates, mécaniques, romanes).",
    icon: "tuiles",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Toiture en tuiles Bruxelles — Pose et rénovation — Vermeech",
    metaDesc: "Couvreur tuiles à Bruxelles : pose, remplacement et entretien de toitures en tuiles plates, mécaniques, romanes. Devis gratuit.",
    keywords: ["toiture tuiles Bruxelles", "couvreur tuiles", "tuiles mécaniques", "tuiles plates", "tuiles romanes"],
    intro: "La tuile reste le matériau de couverture le plus répandu en Belgique. Nous posons tous les types de tuiles, neuves ou de récupération, en respectant le style architectural de votre maison.",
    points: [
      "Tuiles plates (style flamand traditionnel)",
      "Tuiles mécaniques à emboîtement (pose rapide)",
      "Tuiles romanes, canal, vieillies",
      "Terre cuite ou béton",
      "Pose sur liteaux + écran sous-toiture",
    ],
    content: [
      "Notre équipe sélectionne les tuiles adaptées à la pente, à l'exposition et au style de votre maison. Un écran sous-toiture HPV est systématiquement posé pour garantir l'étanchéité à l'eau et à l'air tout en laissant respirer la charpente.",
      "Nous travaillons avec les grandes marques belges et européennes (Koramic, Wienerberger, Imerys) et pouvons fournir des tuiles de récupération pour les rénovations patrimoniales.",
    ],
    faq: [
      { q: "Combien coûte une toiture en tuiles au m² ?", a: "Comptez entre 90 et 150 €/m² TTC (fourniture + pose) selon le type de tuiles, la pente et la complexité. Devis précis après visite." },
      { q: "Quelle durée de vie pour une toiture en tuiles ?", a: "60 à 100 ans pour la terre cuite, 50 à 70 ans pour le béton, à condition d'un entretien régulier (démoussage tous les 5 à 10 ans)." },
    ],
  },
  {
    slug: "toiture-ardoises-naturelles",
    title: "Toiture en ardoises naturelles",
    category: "Couverture tuiles & ardoises",
    short: "Ardoise d'Angers, d'Espagne, pose à la française par des artisans qualifiés.",
    icon: "ardoiseNat",
    image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Toiture ardoises naturelles Bruxelles — Vermeech",
    metaDesc: "Pose et rénovation de toitures en ardoises naturelles à Bruxelles. Ardoises d'Angers, Espagne, Portugal. Pose à la française. Devis gratuit.",
    keywords: ["ardoises naturelles Bruxelles", "couvreur ardoisier", "ardoise Angers Espagne", "toiture ardoise"],
    intro: "L'ardoise naturelle est un matériau noble, durable (80 à 150 ans) et esthétiquement incomparable. Nous maîtrisons la pose à la française, technique exigeante qui fait la différence.",
    points: [
      "Ardoise d'Angers (la plus fine et durable)",
      "Ardoise d'Espagne (Galice, Cabrera) — excellent rapport qualité/prix",
      "Ardoise du Portugal",
      "Pose à la française avec crochets inox",
      "Pureau sur mesure selon la pente",
    ],
    content: [
      "La pose à la française consiste à clouer chaque ardoise (ou fixer par crochets inox) avec un recouvrement précis qui assure l'étanchéité. Cette technique demande un vrai savoir-faire d'ardoisier — nos poseurs sont formés à cette discipline.",
      "Nous conseillons le choix de l'ardoise en fonction de votre budget et de l'exposition : Angers pour le haut de gamme, Espagne Cabrera pour le meilleur compromis.",
    ],
    faq: [
      { q: "Pourquoi l'ardoise d'Angers est-elle si réputée ?", a: "Gisement unique en finesse et en homogénéité, quasi épuisé aujourd'hui. Durée de vie 100-150 ans, aspect bleu-noir profond qui ne se patine pas." },
    ],
  },
  {
    slug: "toiture-ardoises-artificielles",
    title: "Toiture en ardoises artificielles",
    category: "Couverture tuiles & ardoises",
    short: "Fibrociment, ardoise synthétique — alternatives durables et économiques.",
    icon: "ardoiseArt",
    image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Ardoises artificielles Eternit Bruxelles — Vermeech",
    metaDesc: "Pose d'ardoises artificielles en fibrociment à Bruxelles. Alternative économique à l'ardoise naturelle. Eternit, Cedral. Devis gratuit.",
    keywords: ["ardoises artificielles", "fibrociment Eternit", "ardoise synthétique Bruxelles"],
    intro: "Les ardoises en fibrociment (Eternit, Cembrit) offrent l'esthétique de l'ardoise à un coût moindre. Légères, elles conviennent aux charpentes qui ne supporteraient pas l'ardoise naturelle.",
    points: [
      "Poids réduit (≈ 20 kg/m² vs 35 kg/m² en naturelle)",
      "Coloris variés (bleu-noir, gris, brun)",
      "Durée de vie : 50 à 80 ans",
      "Sans amiante (normes actuelles)",
      "Marques belges et européennes reconnues",
    ],
    content: [
      "Les ardoises artificielles modernes sont fabriquées en ciment renforcé de fibres (plus d'amiante depuis 1998 en Belgique). Elles conviennent particulièrement aux toitures à forte pente et aux projets à budget maîtrisé.",
    ],
    faq: [
      { q: "Contiennent-elles encore de l'amiante ?", a: "Non. Depuis 1998, l'amiante est interdite en Belgique dans les matériaux neufs. Si votre toiture date d'avant 2000, elle peut contenir de l'amiante — nous réalisons un diagnostic." },
    ],
  },
  {
    slug: "toiture-zinc",
    title: "Toiture en zinc",
    category: "Couverture tuiles & ardoises",
    short: "Joints debout, zinc naturel ou prélaqué — élégance et longévité.",
    icon: "zinc",
    image: "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Toiture en zinc Bruxelles — Joints debout — Vermeech",
    metaDesc: "Couvreur zingueur à Bruxelles : toiture en zinc à joints debout, zinc naturel ou prélaqué. VMZINC, Rheinzink. Devis gratuit.",
    keywords: ["toiture zinc Bruxelles", "zinc joints debout", "VMZINC", "couvreur zingueur"],
    intro: "Le zinc à joints debout offre une esthétique contemporaine et une étanchéité parfaite, même sur des pentes faibles. Durée de vie : 80 à 100 ans.",
    points: [
      "Zinc naturel (patine grise anthracite)",
      "Zinc prélaqué (toutes couleurs RAL)",
      "VMZINC, Rheinzink — marques premium",
      "Pose à joints debout ou à tasseaux",
      "Adapté aux toitures modernes et patrimoniales",
    ],
    content: [
      "La technique du joint debout consiste à relever les bords de deux bacs de zinc et à les sertir ensemble, créant une étanchéité continue sans aucun perçage. Le résultat : lignes verticales épurées, étanchéité parfaite, maintenance quasi nulle.",
      "Le zinc convient aux pentes à partir de 5%, ce qui en fait une solution idéale pour les extensions, vérandas et toitures contemporaines.",
    ],
    faq: [
      { q: "Le zinc peut-il être posé directement sur du bois ?", a: "Non. Il faut une sous-structure ventilée avec écran pare-pluie pour éviter la corrosion par le dessous (zinc sensible aux remontées capillaires)." },
    ],
  },

  // ============ TOITURE PLATE & ÉTANCHÉITÉ ============
  {
    slug: "toiture-plate-epdm",
    title: "Toiture plate EPDM",
    category: "Toiture plate & étanchéité",
    short: "Membrane caoutchouc, étanchéité durable, sans joints visibles.",
    icon: "epdm",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Toiture plate EPDM Bruxelles — Vermeech",
    metaDesc: "Pose de toiture plate EPDM à Bruxelles. Membrane caoutchouc monobloc, étanchéité 50 ans. Devis gratuit pour votre toit plat ou terrasse.",
    keywords: ["toiture plate EPDM", "étanchéité toit plat", "membrane caoutchouc", "EPDM Bruxelles"],
    intro: "L'EPDM (caoutchouc synthétique) est la solution la plus durable pour les toits plats. Une seule feuille, sans joint, garantit une étanchéité sans faille pendant 50 ans et plus.",
    points: [
      "Membrane monobloc — aucun joint sur la surface",
      "Durée de vie : 50 ans+",
      "Résistant UV, ozone, gel",
      "Pose collée, lestée ou mécanique",
      "Compatible toiture végétalisée",
    ],
    content: [
      "Contrairement au bitume qui se pose en lés soudés, l'EPDM est livré en grandes feuilles (jusqu'à 15 m de large). Résultat : quasi aucun joint, zéro risque d'infiltration aux soudures.",
      "Nous posons aussi bien des toits plats de garages que des toitures végétalisées complexes, avec toutes les garanties fabricant.",
    ],
    faq: [
      { q: "EPDM ou bitume : lequel choisir ?", a: "EPDM : plus cher à l'achat mais 2x plus durable, sans joints, plus écologique. Bitume : moins cher, pose par des couvreurs plus nombreux. Pour un toit neuf, EPDM est quasi toujours le meilleur choix." },
    ],
  },
  {
    slug: "toiture-plate-bitumineuse",
    title: "Toiture plate bitumineuse",
    category: "Toiture plate & étanchéité",
    short: "Multicouche, SBS modifié, résistance éprouvée aux intempéries.",
    icon: "bitume",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Toiture bitume Bruxelles — Roofing multicouche — Vermeech",
    metaDesc: "Étanchéité toiture plate bitume à Bruxelles. Multicouche SBS, soudé au chalumeau. Solution éprouvée. Devis gratuit.",
    keywords: ["toiture bitume", "roofing Bruxelles", "étanchéité bitumineuse", "SBS"],
    intro: "Le bitume modifié SBS reste une solution éprouvée et économique pour les toitures plates. Pose en multicouche soudée, durée de vie 20 à 30 ans.",
    points: [
      "Sous-couche + couche de finition ardoisée",
      "Bitume SBS modifié (souple, résistant)",
      "Soudure au chalumeau",
      "Pente minimale 1,5%",
      "Entretien : contrôle visuel tous les 5 ans",
    ],
    content: [
      "Le multicouche bitume se compose d'une sous-couche (membrane de répartition) et d'une couche de finition granulée (protection UV). Soudées au chalumeau, les deux couches forment un complexe étanche et résistant.",
    ],
    faq: [
      { q: "Combien de temps dure une toiture bitume ?", a: "20 à 30 ans pour un bitume SBS de qualité, correctement posé. Au-delà, un contrôle annuel est recommandé." },
    ],
  },
  {
    slug: "isolation-toiture",
    title: "Isolation toiture",
    category: "Toiture plate & étanchéité",
    short: "Sarking, isolation par soufflage, laine de roche — confort et économies d'énergie.",
    icon: "isolation",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Isolation toiture Bruxelles — Sarking PIR laine — Vermeech",
    metaDesc: "Isolation de toiture à Bruxelles : sarking, laine de roche, PIR, soufflage. Primes région bruxelloise. Devis gratuit.",
    keywords: ["isolation toiture Bruxelles", "sarking", "isolation combles", "primes isolation Bruxelles"],
    intro: "30% des déperditions thermiques d'une maison passent par le toit. Une bonne isolation divise par 3 votre facture de chauffage et donne droit aux primes Bruxelles Environnement.",
    points: [
      "Sarking (isolation par l'extérieur, idéal en rénovation de toiture)",
      "Isolation entre chevrons (par l'intérieur)",
      "Soufflage de laine minérale (combles perdus)",
      "PIR, PUR, laine de roche, laine de bois",
      "Accompagnement demande de primes",
    ],
    content: [
      "Le sarking consiste à poser l'isolant par-dessus la charpente, avant la couverture. C'est la technique la plus performante car elle supprime tous les ponts thermiques et conserve les combles habitables.",
      "Pour les combles perdus, le soufflage de laine minérale en vrac offre un excellent rapport performance/prix et se fait en une journée.",
    ],
    faq: [
      { q: "Quelle épaisseur d'isolant pour atteindre la RT belge ?", a: "En Région bruxelloise, l'exigence actuelle est R ≥ 4,5 m²K/W. Cela correspond à environ 18 cm de laine minérale ou 14 cm de PIR." },
      { q: "Y a-t-il des primes en Région bruxelloise ?", a: "Oui, Bruxelles Environnement propose des primes Rénolution pour l'isolation de toiture. Le montant dépend des revenus et peut atteindre 50 €/m²." },
    ],
  },
  {
    slug: "etancheite-terrasse",
    title: "Étanchéité terrasse",
    category: "Toiture plate & étanchéité",
    short: "Terrasse accessible ou non accessible, étanchéité garantie.",
    icon: "etancheite",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Étanchéité terrasse Bruxelles — EPDM bitume résine — Vermeech",
    metaDesc: "Étanchéité de terrasse à Bruxelles : EPDM, bitume, résine. Terrasse accessible, végétalisée, sur plots. Devis gratuit.",
    keywords: ["étanchéité terrasse Bruxelles", "terrasse sur plot", "résine étanchéité"],
    intro: "Une terrasse accessible doit combiner étanchéité parfaite et revêtement praticable. Nous concevons l'ensemble du complexe : membrane + isolation + protection + revêtement.",
    points: [
      "Terrasse accessible piétons (carrelage sur plots, dalles sur plots)",
      "Terrasse végétalisée (extensive ou intensive)",
      "Terrasse non accessible (simple étanchéité autoprotégée)",
      "Résines polyuréthane pour balcons exigus",
      "Garantie décennale",
    ],
    content: [
      "La terrasse sur plots permet de poser dallage ou carrelage sans percer l'étanchéité. L'eau s'évacue librement sous les dalles, préservant la membrane.",
    ],
    faq: [
      { q: "Peut-on refaire l'étanchéité sans casser le carrelage ?", a: "Dans certains cas oui, en appliquant une résine polyuréthane par-dessus le revêtement existant. Diagnostic nécessaire." },
    ],
  },

  // ============ ZINGUERIE ============
  {
    slug: "gouttieres",
    title: "Gouttières",
    category: "Zinguerie",
    short: "Pose et remplacement (zinc, aluminium, PVC, cuivre). Sur mesure.",
    icon: "gouttiere",
    image: "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Gouttières Bruxelles — Zinc aluminium PVC — Vermeech",
    metaDesc: "Pose et remplacement de gouttières à Bruxelles. Zinc, aluminium, PVC, cuivre. Gouttières pendantes ou rampantes. Devis gratuit.",
    keywords: ["gouttières Bruxelles", "gouttière zinc", "gouttière aluminium", "remplacement gouttière"],
    intro: "La gouttière est l'élément qui protège vos murs de façade et vos fondations des eaux de pluie. Bien dimensionnée et bien posée, elle dure 40 ans et plus.",
    points: [
      "Zinc : classique belge, 40 ans",
      "Aluminium : léger, sans entretien",
      "PVC : économique, 20-25 ans",
      "Cuivre : premium, 80 ans",
      "Pendantes (fixées en façade) ou rampantes (posées sur corniche)",
    ],
    content: [
      "Le bon dimensionnement dépend de la surface de toiture et de la pluviométrie — une gouttière sous-dimensionnée déborde, surdimensionnée coûte cher inutilement. Nous calculons la section adaptée à chaque façade.",
    ],
    faq: [
      { q: "À quelle fréquence nettoyer les gouttières ?", a: "Une à deux fois par an, de préférence en automne après la chute des feuilles et au printemps. Une gouttière bouchée déborde et peut pourrir les bas de toiture." },
    ],
  },
  {
    slug: "descentes-eau-pluviale",
    title: "Descentes d'eau pluviale",
    category: "Zinguerie",
    short: "Installation et raccordement, évacuation efficace des eaux de pluie.",
    icon: "descente",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Descentes d'eau pluviale Bruxelles — Vermeech",
    metaDesc: "Pose de descentes d'eau pluviale à Bruxelles. Zinc, aluminium, PVC. Raccordement égout ou citerne. Devis gratuit.",
    keywords: ["descente eau pluviale", "tuyau descente gouttière", "raccordement eau pluie"],
    intro: "Les descentes évacuent l'eau des gouttières vers l'égout ou une citerne de récupération. Nous les dimensionnons et les raccordons aux normes belges.",
    points: [
      "Sections 80, 100, 120 mm selon la surface",
      "Fixations inox (pas de rouille en façade)",
      "Raccordement égout ou citerne",
      "Trop-plein et regard de visite",
      "Coudes et déviations sur mesure",
    ],
    content: [
      "Le raccordement à une citerne de récupération d'eau de pluie permet d'alimenter toilettes, machine à laver et arrosage — une économie substantielle pour un investissement modeste.",
    ],
    faq: [],
  },
  {
    slug: "bacs-de-corniche",
    title: "Bacs de corniche",
    category: "Zinguerie",
    short: "Habillage, bardage et finition de façade. Voir notre page dédiée.",
    icon: "bac",
    image: "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Bacs de corniche Bruxelles — Zinc aluminium cuivre — Vermeech",
    metaDesc: "Bacs de corniche sur mesure à Bruxelles. Zinc naturel, zinc prélaqué, cuivre, aluminium. Pose par zingueurs certifiés. Devis gratuit.",
    keywords: ["bacs de corniche Bruxelles", "bac d'égout", "habillage corniche"],
    intro: "Le bac de corniche assure la transition entre la toiture et la gouttière, tout en protégeant la sablière. C'est notre spécialité — découvrez notre page dédiée pour tous les détails.",
    points: [
      "Mesure et découpe en atelier",
      "Zinc, aluminium, cuivre, acier galvanisé",
      "Pose par zingueurs certifiés",
      "Compatible toutes tuiles et ardoises",
      "Garantie d'étanchéité",
    ],
    content: [
      "Consultez notre page dédiée pour le détail des matériaux, avantages et galerie de réalisations.",
    ],
    faq: [],
  },
  {
    slug: "solins-abergements",
    title: "Solins et abergements",
    category: "Zinguerie",
    short: "Étanchéité autour des cheminées, lucarnes, fenêtres de toit.",
    icon: "solin",
    image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Solins cheminée Bruxelles — Abergements zinc — Vermeech",
    metaDesc: "Pose de solins et abergements à Bruxelles. Étanchéité autour de cheminées, lucarnes, Velux. Zinc, plomb. Devis gratuit.",
    keywords: ["solin cheminée", "abergement Velux", "étanchéité cheminée toit"],
    intro: "Les points singuliers d'une toiture (cheminées, lucarnes, sorties de VMC) sont les principales sources d'infiltration. Le solin est la pièce qui assure leur étanchéité.",
    points: [
      "Solins en zinc ou plomb",
      "Abergements préfabriqués pour fenêtres de toit",
      "Costières maçonnées + solins métalliques",
      "Mastic polyuréthane en finition",
      "Révision des solins existants",
    ],
    content: [
      "Un solin mal posé ou fatigué par le temps provoque des infiltrations lentes mais destructrices. Nous remplaçons les solins vétustes par des pièces neuves en zinc soudé, garanties étanches.",
    ],
    faq: [],
  },
  {
    slug: "faitage-rive",
    title: "Faîtage et rive",
    category: "Zinguerie",
    short: "Pose de faîtières, closoirs, rives — finition parfaite de votre toiture.",
    icon: "faitage",
    image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Faîtage et rive de toiture Bruxelles — Vermeech",
    metaDesc: "Pose de faîtages et rives à Bruxelles. Faîtières, closoirs ventilés, rives latérales. Finition soignée. Devis gratuit.",
    keywords: ["faîtage toiture", "rive toit", "closoir ventilé"],
    intro: "Le faîtage (haut de toit) et la rive (côté pignon) doivent être parfaitement ventilés et étanches. Ces éléments finissent visuellement la toiture.",
    points: [
      "Faîtières céramique, terre cuite ou zinc",
      "Closoirs ventilés (obligatoires en construction neuve)",
      "Rives latérales à sec ou scellées",
      "Abouts de rive décoratifs",
      "Finition adaptée au style de la maison",
    ],
    content: [
      "Le closoir ventilé est une pièce souple (aluminium plissé ou membrane EPDM) qui couvre le faîtage tout en laissant passer l'air. Il évite la condensation sous la couverture et prolonge la durée de vie de la charpente.",
    ],
    faq: [],
  },

  // ============ ENTRETIEN & RÉPARATION ============
  {
    slug: "nettoyage-demoussage",
    title: "Nettoyage et démoussage",
    category: "Entretien & Réparation",
    short: "Haute pression, traitement hydrofuge pour prolonger la vie de votre toiture.",
    icon: "nettoyage",
    image: "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Nettoyage démoussage toiture Bruxelles — Vermeech",
    metaDesc: "Nettoyage et démoussage de toiture à Bruxelles. Haute pression, traitement anti-mousse, hydrofuge coloré. Devis gratuit.",
    keywords: ["démoussage toiture Bruxelles", "nettoyage toit", "hydrofuge toiture", "anti-mousse"],
    intro: "La mousse retient l'humidité et accélère la dégradation des tuiles. Un démoussage tous les 5 à 10 ans prolonge significativement la durée de vie de votre toiture.",
    points: [
      "Nettoyage haute pression contrôlée",
      "Traitement anti-mousse curatif",
      "Hydrofuge incolore ou coloré (ravive les tuiles)",
      "Protection façade et jardin",
      "Intervention en un jour",
    ],
    content: [
      "Attention aux offres trop agressives : une pression trop forte abîme l'émaillage des tuiles. Nos équipes dosent la pression selon l'état et le type de tuiles.",
    ],
    faq: [
      { q: "À quelle fréquence démousser sa toiture ?", a: "Tous les 5 à 10 ans selon l'exposition (nord humide = plus fréquent). Un contrôle visuel annuel permet d'anticiper." },
      { q: "L'hydrofuge coloré est-il durable ?", a: "Oui, les hydrofuges modernes tiennent 10 à 15 ans. Ils imperméabilisent la tuile tout en la teintant." },
    ],
  },
  {
    slug: "reparation-urgence",
    title: "Réparation d'urgence",
    category: "Entretien & Réparation",
    short: "Intervention rapide après tempête, infiltration ou dégât des eaux.",
    icon: "urgence",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Réparation toiture urgence Bruxelles — Vermeech",
    metaDesc: "Réparation d'urgence toiture à Bruxelles : tempête, infiltration, tuiles cassées. Intervention rapide, bâchage. Écrivez-nous.",
    keywords: ["réparation toiture urgence", "couvreur urgence Bruxelles", "bâchage toiture", "infiltration toit"],
    intro: "Tempête, infiltration, branche tombée sur le toit ? Nous intervenons rapidement pour sécuriser la toiture et empêcher l'aggravation des dégâts.",
    points: [
      "Bâchage provisoire immédiat",
      "Constat pour l'assurance (photos, rapport)",
      "Réparation définitive planifiée",
      "Zone d'intervention : Bruxelles et périphérie",
      "Écrivez-nous pour une intervention",
    ],
    content: [
      "En cas de sinistre, le premier réflexe est de sécuriser : nous posons une bâche temporaire pour stopper les infiltrations, puis nous établissons un devis détaillé pour la réparation, accepté par la plupart des assurances belges.",
    ],
    faq: [
      { q: "L'assurance habitation couvre-t-elle les dégâts de toiture ?", a: "Oui, la garantie tempête (> 80 km/h) est incluse dans toutes les polices incendie en Belgique. Nous fournissons les documents nécessaires." },
    ],
  },
  {
    slug: "inspection-toiture",
    title: "Inspection toiture",
    category: "Entretien & Réparation",
    short: "Diagnostic complet, rapport photos détaillé avant travaux.",
    icon: "inspection",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Inspection toiture Bruxelles — Diagnostic — Vermeech",
    metaDesc: "Inspection et diagnostic de toiture à Bruxelles. Rapport photo détaillé, estimation travaux. Avant achat ou vente immobilière.",
    keywords: ["inspection toiture Bruxelles", "diagnostic toiture", "expertise toit achat"],
    intro: "Avant une rénovation, un achat immobilier ou simplement pour votre tranquillité, une inspection complète fait le point sur l'état réel de votre toiture.",
    points: [
      "Inspection visuelle complète (extérieur + combles)",
      "Photos drone si nécessaire",
      "Rapport écrit avec priorités d'intervention",
      "Estimation des travaux",
      "Indépendant de toute vente",
    ],
    content: [
      "Le rapport détaille l'état de la charpente, de la couverture, de la zinguerie, de l'isolation et identifie les points urgents, recommandés ou à surveiller. C'est un outil précieux pour négocier un achat immobilier.",
    ],
    faq: [],
  },
  {
    slug: "remplacement-tuiles-cassees",
    title: "Remplacement de tuiles cassées",
    category: "Entretien & Réparation",
    short: "Intervention ponctuelle pour restaurer l'étanchéité de votre toit.",
    icon: "remplacement",
    image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Remplacement tuiles cassées Bruxelles — Vermeech",
    metaDesc: "Remplacement de tuiles cassées à Bruxelles. Intervention rapide, tuiles assorties (terre cuite, béton). Devis gratuit.",
    keywords: ["tuiles cassées", "remplacement tuile", "réparation tuile toit"],
    intro: "Une tuile cassée, c'est une infiltration qui commence. Nous remplaçons les tuiles abîmées avec des éléments assortis (neufs ou récupération pour les modèles anciens).",
    points: [
      "Diagnostic et comptage des tuiles à remplacer",
      "Approvisionnement en tuiles identiques",
      "Tuiles de récupération pour modèles arrêtés",
      "Vérification des liteaux sous-jacents",
      "Intervention en quelques heures",
    ],
    content: [],
    faq: [],
  },

  // ============ MENUISERIE EXTÉRIEURE TOITURE ============
  {
    slug: "lucarnes",
    title: "Lucarnes",
    category: "Menuiserie extérieure toiture",
    short: "Construction et rénovation de lucarnes (rampantes, à bâtière, jacobines).",
    icon: "lucarne",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Lucarnes Bruxelles — Construction et rénovation — Vermeech",
    metaDesc: "Construction de lucarnes à Bruxelles : rampantes, à bâtière, jacobines. Gain d'espace et lumière dans les combles. Devis gratuit.",
    keywords: ["lucarne toit Bruxelles", "lucarne rampante", "lucarne jacobine", "extension combles"],
    intro: "Une lucarne transforme des combles en pièce habitable confortable. Nous construisons et rénovons tous les types de lucarnes, dans le respect du style bruxellois.",
    points: [
      "Lucarne rampante (toit plat ou légère pente)",
      "Lucarne à bâtière (deux pentes, style classique)",
      "Lucarne jacobine (triangulaire, patrimoine belge)",
      "Étude d'intégration à l'existant",
      "Demande de permis si nécessaire",
    ],
    content: [
      "Chaque lucarne est dimensionnée selon l'espace intérieur à gagner, la pente du toit et les contraintes urbanistiques. À Bruxelles, une lucarne peut nécessiter un permis d'urbanisme — nous constituons le dossier.",
    ],
    faq: [
      { q: "Faut-il un permis pour créer une lucarne ?", a: "À Bruxelles, oui dans la plupart des cas (modification de volume visible). Nous vérifions la réglementation applicable à votre commune." },
    ],
  },
  {
    slug: "fenetres-de-toit",
    title: "Fenêtres de toit",
    category: "Menuiserie extérieure toiture",
    short: "Pose de Velux et équivalents — apport lumineux et aération optimale.",
    icon: "velux",
    image: "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Fenêtres de toit Velux Bruxelles — Installateur — Vermeech",
    metaDesc: "Pose de Velux et fenêtres de toit à Bruxelles. Installateur certifié. Manuel, électrique, solaire. Devis gratuit.",
    keywords: ["Velux Bruxelles", "fenêtre de toit", "installateur Velux", "Fakro Roto"],
    intro: "Velux, Fakro, Roto — nous posons toutes les marques de fenêtres de toit, y compris modèles électriques et solaires avec volets roulants intégrés.",
    points: [
      "Velux, Fakro, Roto",
      "Manuelles, électriques, solaires",
      "Volets roulants et stores sur mesure",
      "Abergements d'origine (garantie étanchéité)",
      "Découpe charpente et raccordement intérieur",
    ],
    content: [
      "Le choix de la taille dépend de la surface de la pièce (règle des 1/6 : 1 m² de fenêtre pour 6 m² de pièce). Le choix du vitrage dépend de l'orientation — triple vitrage au nord, vitrage à contrôle solaire au sud.",
    ],
    faq: [
      { q: "Prime pour remplacer un Velux ?", a: "En Rénolution Bruxelles, le remplacement d'une fenêtre de toit simple vitrage par du triple vitrage donne droit à une prime énergie." },
    ],
  },
  {
    slug: "coyaux",
    title: "Coyaux",
    category: "Menuiserie extérieure toiture",
    short: "Rallongement de charpente, création de débord de toit pour protéger la façade.",
    icon: "coyau",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Coyaux de toiture Bruxelles — Débord de toit — Vermeech",
    metaDesc: "Création et rénovation de coyaux à Bruxelles. Rallongement de charpente pour débord de toit. Style traditionnel belge. Devis gratuit.",
    keywords: ["coyau toiture", "débord de toit", "rallonge charpente", "corniche belge"],
    intro: "Le coyau est la rallonge de charpente qui crée un débord de toit au-dessus de la façade. Il protège le mur de la pluie et donne un cachet traditionnel aux maisons belges.",
    points: [
      "Coyaux en bois massif assortis à la charpente",
      "Création ou restauration",
      "Adaptation au style architectural local",
      "Protection de la façade prolongée",
      "Finition peinte ou lasurée",
    ],
    content: [
      "Les coyaux se retrouvent typiquement sur les maisons de maître bruxelloises et les fermes wallonnes. Nous restaurons ou reproduisons les coyaux d'origine avec des bois assortis.",
    ],
    faq: [],
  },
];

// Helpers
export const getServiceBySlug = (slug: string): Service | undefined =>
  SERVICES.find((s) => s.slug === slug);

export const getAllSlugs = (): string[] => SERVICES.map((s) => s.slug);

// Regroupe les services par catégorie, dans l'ordre d'apparition
export const getServicesByCategory = (): Record<string, Service[]> => {
  const map: Record<string, Service[]> = {};
  for (const s of SERVICES) {
    if (!map[s.category]) map[s.category] = [];
    map[s.category].push(s);
  }
  return map;
};

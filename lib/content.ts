import {
  Compass,
  Users,
  BrainCircuit,
  ShieldCheck,
  Boxes,
  Workflow,
  Scale,
  Layers,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------
   Contenu centralisé du site A2M Partners.
   Ton : institutionnel, confiant, orienté impact.
   ⚠️ Les chiffres, témoignages et coordonnées sont des PLACEHOLDERS
      crédibles, à remplacer par les données réelles du cabinet.
------------------------------------------------------------------ */

export const brand = {
  name: "A2M Partners",
  baseline: "Le conseil de direction, augmenté par la technologie de confiance.",
  // ⚠️ Coordonnées de démonstration — à remplacer.
  email: "contact@a2mpartners.com",
  phone: "+242 06 800 50 50",
  address: "Brazzaville",
  linkedin: "https://www.linkedin.com/company/a2m-partners",
};

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "À propos", href: "#a-propos" },
  { label: "Expertises", href: "#expertises" },
  { label: "Approche", href: "#approche" },
  { label: "Résultats", href: "#resultats" },
  { label: "Contact", href: "#contact" },
];

/* ----------------------------- Hero ----------------------------- */
export const hero = {
  eyebrow: "Cabinet de conseil & innovation",
  titleLine1: "Conseiller les décideurs.",
  titleLine2: "Sécuriser leur futur.",
  subtitle:
    "A2M Partners accompagne les dirigeants et les organisations dans la définition et la mise en œuvre de leurs orientations stratégiques, en conjuguant expertise en leadership, intelligence artificielle, cybersécurité et blockchain.",
  primaryCta: { label: "Prendre rendez-vous", href: "#contact" },
  secondaryCta: { label: "Découvrir nos expertises", href: "#expertises" },
  trustLabel: "Aux côtés des comités exécutifs et des organisations en transformation",
  sectors: ["Finance", "Industrie", "Santé", "Secteur public", "Énergie", "Tech"],
};

/* ---------------------------- À propos -------------------------- */
export const about = {
  eyebrow: "Le cabinet",
  title: "Un partenaire de confiance pour les décisions qui engagent l’avenir.",
  lead: "A2M Partners réunit stratèges, opérationnels et experts technologiques au sein d’un même cabinet.",
  body: "Nous combinons la rigueur du conseil de direction et la maîtrise des technologies critiques pour transformer l’incertitude en trajectoire claire. Notre conviction : une stratégie n’a de valeur que si elle s’exécute — et toute exécution moderne repose sur la technologie et sur la confiance.",
  pillars: [
    {
      label: "Indépendance",
      icon: Scale as LucideIcon,
      description:
        "Un conseil libre, sans conflit d’intérêts, aligné sur vos seuls objectifs.",
    },
    {
      label: "Pluridisciplinarité",
      icon: Layers as LucideIcon,
      description:
        "Stratégie, leadership et technologie réunis dans une même équipe.",
    },
    {
      label: "Exigence",
      icon: Sparkles as LucideIcon,
      description:
        "Des standards de cabinet de premier plan, à chaque livrable.",
    },
  ],
};

/* ---------------------------- Services -------------------------- */
export type Service = {
  id: string;
  label: string;
  title: string;
  description: string;
  points: string[];
  icon: LucideIcon;
  featured?: boolean;
};

export const services: Service[] = [
  {
    id: "conseil-strategie",
    label: "Conseil & Stratégie",
    title: "Éclairer les choix structurants.",
    description:
      "Vision, croissance et modèles opérationnels : nous transformons les ambitions en trajectoires actionnables, à l’échelle.",
    icon: Compass,
    featured: true,
    points: [
      "Stratégie d’entreprise & corporate",
      "Transformation & efficacité opérationnelle",
      "Croissance, M&A et nouveaux marchés",
      "Pilotage de la performance",
    ],
  },
  {
    id: "leadership",
    label: "Leadership",
    title: "Renforcer ceux qui portent le changement.",
    description:
      "Nous accompagnons dirigeants et équipes pour faire de la conduite du changement un avantage durable.",
    icon: Users,
    points: [
      "Accompagnement de comités exécutifs",
      "Conduite du changement",
      "Organisation & gouvernance",
      "Développement du leadership",
    ],
  },
  {
    id: "ai",
    label: "Intelligence artificielle",
    title: "Faire de l’IA un levier de valeur maîtrisé.",
    description:
      "De la stratégie au déploiement, nous mettons l’intelligence artificielle au service d’une valeur réelle et responsable.",
    icon: BrainCircuit,
    points: [
      "Stratégie & cas d’usage IA",
      "IA générative en production",
      "Gouvernance & conformité (AI Act)",
      "Data & socle technologique",
    ],
  },
  {
    id: "cybersecurite",
    label: "Cybersécurité",
    title: "Protéger l’entreprise et sa réputation.",
    description:
      "Face à des menaces en mutation, nous sécurisons vos actifs, vos données et la continuité de votre activité.",
    icon: ShieldCheck,
    points: [
      "Diagnostic & gestion des risques",
      "Sécurité dès la conception (by design)",
      "Conformité (NIS2, ISO 27001)",
      "Réponse à incident & résilience",
    ],
  },
  {
    id: "blockchain",
    label: "Blockchain",
    title: "Concevoir des solutions de confiance.",
    description:
      "Traçabilité, décentralisation et tokenisation : nous bâtissons des infrastructures numériques de confiance.",
    icon: Boxes,
    points: [
      "Stratégie & cas d’usage",
      "Tokenisation & actifs numériques",
      "Smart contracts & audit",
      "Conformité (MiCA)",
    ],
  },
];

/* ------------------------- Différenciation ---------------------- */
export type Differentiator = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const differentiation = {
  eyebrow: "Pourquoi A2M",
  title: "Ce qui nous distingue.",
  lead: "Nous ne ressemblons ni à un cabinet de stratégie classique, ni à un intégrateur technologique. Nous sommes les deux à la fois.",
  items: [
    {
      title: "Du conseil à l’exécution",
      description:
        "Nous ne livrons pas de simples recommandations : nous conduisons leur mise en œuvre jusqu’à l’impact mesurable.",
      icon: Workflow,
    },
    {
      title: "Stratégie et technologie réunies",
      description:
        "Une combinaison rare de conseil de direction et d’expertise pointue en IA, cybersécurité et blockchain.",
      icon: BrainCircuit,
    },
    {
      title: "La confiance comme principe",
      description:
        "Sécurité, conformité et éthique intégrées à chaque mission, par conception.",
      icon: ShieldCheck,
    },
    {
      title: "Sur-mesure, jamais standard",
      description:
        "Des dispositifs taillés pour votre contexte, votre secteur et vos contraintes réelles.",
      icon: Compass,
    },
  ] satisfies Differentiator[],
};

/* ---------------------------- Méthode --------------------------- */
export type MethodStep = {
  index: string;
  title: string;
  description: string;
};

export const method = {
  eyebrow: "Notre approche",
  title: "Du diagnostic à l’impact mesuré.",
  lead: "Une méthode rigoureuse et transparente, conçue pour produire des résultats durables, aux côtés de vos équipes.",
  steps: [
    {
      index: "01",
      title: "Diagnostic",
      description:
        "Comprendre en profondeur votre contexte, vos enjeux et vos données.",
    },
    {
      index: "02",
      title: "Stratégie",
      description:
        "Définir une trajectoire claire, priorisée et réellement actionnable.",
    },
    {
      index: "03",
      title: "Exécution",
      description:
        "Déployer aux côtés de vos équipes, avec exigence et rythme soutenu.",
    },
    {
      index: "04",
      title: "Impact",
      description:
        "Mesurer, ancrer et transmettre les résultats dans la durée.",
    },
  ] satisfies MethodStep[],
};

/* --------------------------- Résultats -------------------------- */
export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

export const proof = {
  eyebrow: "Résultats",
  title: "Des résultats qui parlent.",
  lead: "L’impact se mesure. Voici l’empreinte de nos missions auprès de nos clients.",
  // ⚠️ Chiffres illustratifs — à remplacer par les données réelles.
  stats: [
    { value: 150, prefix: "+", label: "missions menées" },
    { value: 12, label: "secteurs d’activité" },
    { value: 95, suffix: " %", label: "de confiance renouvelée" },
    { value: 5, label: "expertises intégrées" },
  ] satisfies Stat[],
  // ⚠️ Témoignages de démonstration — à remplacer.
  testimonials: [
    {
      quote:
        "A2M Partners a transformé une ambition floue en feuille de route exécutable — et l’a menée avec nous jusqu’au résultat.",
      author: "Directrice Générale",
      role: "Groupe industriel",
    },
    {
      quote:
        "Une rare capacité à parler stratégie au comité et architecture aux équipes techniques, sans jamais perdre le fil.",
      author: "Directeur des Systèmes d’Information",
      role: "Services financiers",
    },
    {
      quote:
        "Leur exigence sur la sécurité et la conformité nous a évité des angles morts critiques. Un partenaire de confiance.",
      author: "Secrétaire Général",
      role: "Secteur public",
    },
  ] satisfies Testimonial[],
};

/* ---------------------------- Contact --------------------------- */
export const contact = {
  eyebrow: "Contact",
  title: "Parlons de votre prochaine décision stratégique.",
  lead: "Échangeons sur vos enjeux. Nous revenons vers vous sous 48 heures ouvrées.",
  subjects: [
    "Conseil & Stratégie",
    "Leadership",
    "Intelligence artificielle",
    "Cybersécurité",
    "Blockchain",
    "Autre sujet",
  ],
};

/* ----------------------------- Footer --------------------------- */
export const footer = {
  cabinet: [
    { label: "À propos", href: "#a-propos" },
    { label: "Notre approche", href: "#approche" },
    { label: "Résultats", href: "#resultats" },
    { label: "Contact", href: "#contact" },
  ],
  legal: [
    { label: "Mentions légales", href: "#" },
    { label: "Politique de confidentialité", href: "#" },
  ],
};

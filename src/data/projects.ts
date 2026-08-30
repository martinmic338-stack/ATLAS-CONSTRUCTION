import type { Locale } from "@/lib/i18n";

/**
 * SECTION « NOS RÉALISATIONS ».
 *
 * Les entrées ci-dessous sont des PLACEHOLDERS à caractère illustratif
 * (nom, localisation, catégorie, description, date, statut, photo).
 * Elles doivent être remplacées par les projets réels d'ATLAS CONSTRUCTION
 * avant toute communication officielle.
 *
 * Architecture prévue pour chaque projet :
 *   - name / location / category / description / date / status / image
 * Le badge « ILLUSTRATIF » est affiché tant que `placeholder` est true.
 */

export type Project = {
  id: string;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  category: string;
  location: string;
  date: string;
  status: Record<Locale, string>;
  image: string;
  placeholder: boolean;
};

export const projects: Project[] = [
  {
    id: "projet-01",
    name: {
      fr: "Construction d'un immeuble résidentiel",
      en: "Residential building construction",
    },
    location: "Bukavu, Sud-Kivu",
    category: "Bâtiment",
    description: {
      fr: "Construction d'un bâtiment résidentiel avec infrastructure complète. Projet illustratif à remplacer par une réalisation réelle.",
      en: "Construction of a residential building with full infrastructure. Illustrative project to be replaced by a real delivery.",
    },
    date: "2025 — 2026",
    status: { fr: "En cours", en: "Ongoing" },
    image: "/images/hero-3.jpg",
    placeholder: true,
  },
  {
    id: "projet-02",
    name: {
      fr: "Aménagement d'infrastructure",
      en: "Infrastructure development",
    },
    location: "Sud-Kivu, RDC",
    category: "Travaux Publics",
    description: {
      fr: "Projet d'aménagement et de travaux publics. Projet illustratif à remplacer par une réalisation réelle.",
      en: "Public works and development project. Illustrative project to be replaced by a real delivery.",
    },
    date: "2025",
    status: { fr: "Illustratif", en: "Illustrative" },
    image: "/images/coulage.jpg",
    placeholder: true,
  },
  {
    id: "projet-03",
    name: {
      fr: "Ouvrage de génie civil",
      en: "Civil engineering structure",
    },
    location: "Sud-Kivu, RDC",
    category: "Génie Civil",
    description: {
      fr: "Travaux de structure et d'infrastructure. Projet illustratif à remplacer par une réalisation réelle.",
      en: "Structural and infrastructure works. Illustrative project to be replaced by a real delivery.",
    },
    date: "2025",
    status: { fr: "Illustratif", en: "Illustrative" },
    image: "/images/equipe-technique.jpg",
    placeholder: true,
  },
];

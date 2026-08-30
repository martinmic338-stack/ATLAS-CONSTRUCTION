import type { Locale } from "@/lib/i18n";

/**
 * LISTE DES DOMAINES D'INTERVENTION (BTP).
 *
 * À VALIDER AVEC LE CLIENT :
 * ces catégories sont proposées comme structure d'ensemble prête à être
 * remplacée / complétée par ATLAS CONSTRUCTION.
 *
 * Chaque service affiche : numéro, titre, description, image et CTA WhatsApp.
 * Les textes sont fournis en français et en anglais ; pour modifier un
 * service, éditez simplement l'objet correspondant.
 * Pour ajouter un service, copiez/collez un objet et changez ses valeurs.
 */

export type Service = {
  id: string;
  number: string;
  title: Record<Locale, string>;
  tagline: Record<Locale, string>;
  description: Record<Locale, string>;
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    id: "batiment",
    number: "01",
    title: { fr: "Bâtiment", en: "Building" },
    tagline: {
      fr: "Construction de bâtiments",
      en: "Building construction",
    },
    description: {
      fr: "Construction et travaux liés aux bâtiments : conception et réalisation d'ouvrages pour particuliers, entreprises et institutions.",
      en: "Construction and building works: design and delivery of structures for individuals, companies and institutions.",
    },
    image: "/images/coulage.jpg",
    imageAlt: "Coulage d'armatures en béton sur un chantier de bâtiment",
  },
  {
    id: "travaux-publics",
    number: "02",
    title: { fr: "Travaux Publics", en: "Public Works" },
    tagline: {
      fr: "Infrastructures & aménagements",
      en: "Infrastructure & development",
    },
    description: {
      fr: "Travaux liés aux infrastructures et à l'aménagement du territoire : voies, réseaux et ouvrages publics.",
      en: "Works related to infrastructure and land development: roads, networks and public structures.",
    },
    image: "/images/hero-2.jpg",
    imageAlt: "Chantier d'infrastructure et travaux publics",
  },
  {
    id: "genie-civil",
    number: "03",
    title: { fr: "Génie Civil", en: "Civil Engineering" },
    tagline: {
      fr: "Construction & infrastructure",
      en: "Construction & infrastructure",
    },
    description: {
      fr: "Travaux de construction et d'infrastructure : ouvrages d'art, terrassements et structures lourdes.",
      en: "Construction and infrastructure works: structures, earthworks and heavy civil works.",
    },
    image: "/images/hero-1.jpg",
    imageAlt: "Ouvrage de génie civil en cours de construction",
  },
  {
    id: "renovation",
    number: "04",
    title: { fr: "Rénovation", en: "Renovation" },
    tagline: {
      fr: "Rénovation & réhabilitation",
      en: "Renovation & rehabilitation",
    },
    description: {
      fr: "Travaux de rénovation et de réhabilitation de bâtiments existants : remise en état, finitions et mises aux normes.",
      en: "Renovation and rehabilitation of existing buildings: refurbishment, finishes and compliance upgrades.",
    },
    image: "/images/prefabrique-2.png",
    imageAlt: "Éléments préfabriqués utilisés dans le bâtiment",
  },
];

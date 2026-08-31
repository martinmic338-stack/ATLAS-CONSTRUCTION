/**
 * Informations centralisées de l'entreprise.
 * Modifiez uniquement ce fichier pour mettre à jour les coordonnées,
 * le numéro WhatsApp (règle absolue : tous les CTA commerciaux pointent
 * vers ce numéro), ou les statistiques affichées sur le site.
 *
 * ATTENTION — AUTHENTICITÉ :
 * Les statistiques (années, projets, employés) sont des valeurs
 * PAR DÉFAUT à confirmer par ATLAS CONSTRUCTION avant mise en ligne.
 */

export const company = {
  name: "ATLAS CONSTRUCTION SARL",
  shortName: "ATLAS CONSTRUCTION",
  sector: "Bâtiments & Travaux Publics",
  sectorShort: "BTP",
  city: "Bukavu",
  province: "Sud-Kivu",
  country: "RDC",
  adresse: "11, Avenue Feu Rouge, Immeuble Le Pigeon",
  quartier: "Quartier La Botte",
  commune: "Commune d'Ibanda",
  fullAddress:
    "11, Avenue Feu Rouge, Immeuble Le Pigeon, Quartier La Botte, Commune d'Ibanda, Bukavu, Sud-Kivu, RDC",
  phoneDisplay: "+243 821 188 773",
  phoneE164: "+243821188773",
  whatsappNumber: "243821188773",
  email: "atlasconstruction128@gmail.com",
  rccm: "CD/KIS/RCCM/25-A-00164",
  numero: "14721",
  identifiant: "A1916518B",
  expiration: "17 juillet 2031",
} as const;

/**
 * Statistiques présentées sur la page d'accueil.
 * À faire valider par le client puis à remplacer ici.
 */
export const stats = [
  { value: "6", label: "Années d'expérience" },
  { value: "20", label: "Projets réalisés" },
  { value: "150", label: "Employés et collaborateurs" },
] as const;

/**
 * Affiche ou non les statistiques (années / projets / employés) sur l'accueil.
 * Mettre à `true` UNIQUEMENT une fois les valeurs confirmées par le client.
 */
export const showStats = false;

/**
 * URL de base du site (canonical, sitemap, Open Graph…).
 * À remplacer par le domaine définitif avant mise en production.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.SITE_URL ??
  "https://atlasconstruction.vercel.app";

export const site = {
  name: company.name,
  description:
    "ATLAS CONSTRUCTION SARL est une entreprise spécialisée dans le secteur des Bâtiments et Travaux Publics à Bukavu, Sud-Kivu, RDC.",
  locale: "fr_FR",
} as const;
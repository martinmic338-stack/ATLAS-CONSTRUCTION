import { company } from "./company";

/**
 * Règle absolue du site :
 * tous les CTA commerciaux conduisent vers WhatsApp (+243 821 188 773).
 * Le numéro n'est centralisé qu'ici : modifiez `company.whatsappNumber`
 * pour le changer partout.
 */

export const WHATSAPP_BASE = `https://wa.me/${company.whatsappNumber}`;

export function whatsappLink(message?: string): string {
  if (!message) return WHATSAPP_BASE;
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

/** Messages pré-remplis selon le contexte commercial. */
export const waMessages = {
  general:
    "Bonjour ATLAS CONSTRUCTION, je souhaite discuter d'un projet de construction.",
  devis: "Bonjour ATLAS CONSTRUCTION, je souhaite demander un devis.",
  services:
    "Bonjour ATLAS CONSTRUCTION, je souhaite demander des informations sur vos services.",
  projet: "Bonjour ATLAS CONSTRUCTION, je souhaite parler de mon projet.",
  consultation:
    "Bonjour ATLAS CONSTRUCTION, je souhaite obtenir une consultation.",
} as const;

export const telephoneLink = `tel:${company.phoneE164}`;
export const emailLink = `mailto:${company.email}`;
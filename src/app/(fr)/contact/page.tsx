import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("fr", "contact", "/contact");

export default function Page() {
  return <ContactPage locale="fr" />;
}

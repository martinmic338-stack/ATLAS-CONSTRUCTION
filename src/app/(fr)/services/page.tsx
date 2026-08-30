import type { Metadata } from "next";
import ServicesPage from "@/components/pages/ServicesPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("fr", "services", "/services");

export default function Page() {
  return <ServicesPage locale="fr" />;
}

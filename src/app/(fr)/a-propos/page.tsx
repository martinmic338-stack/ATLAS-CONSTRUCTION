import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("fr", "about", "/a-propos");

export default function Page() {
  return <AboutPage locale="fr" />;
}

import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("en", "about", "/a-propos");

export default function Page() {
  return <AboutPage locale="en" />;
}

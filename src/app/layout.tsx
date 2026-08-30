import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { company, site, siteUrl } from "@/lib/company";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ATLAS CONSTRUCTION SARL | Bâtiments & Travaux Publics à Bukavu",
    template: "%s | ATLAS CONSTRUCTION SARL",
  },
  description:
    "ATLAS CONSTRUCTION SARL est une entreprise spécialisée dans le secteur des Bâtiments et Travaux Publics à Bukavu, Sud-Kivu, RDC.",
  keywords: [
    "ATLAS CONSTRUCTION",
    "BTP Bukavu",
    "Bâtiments et Travaux Publics",
    "entreprise construction Sud-Kivu",
    "génie civil RDC",
    "construction Bukavu",
  ],
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "139x140" },
      { url: "/images/logo.png", type: "image/png" },
    ],
    apple: [{ url: "/images/logo.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: siteUrl,
    siteName: company.name,
    title: "ATLAS CONSTRUCTION SARL | Bâtiments & Travaux Publics à Bukavu",
    description: site.description,
    images: [
      {
        url: `${siteUrl}/images/hero-1.jpg`,
        width: 1408,
        height: 768,
        alt: "ATLAS CONSTRUCTION SARL — Bâtiments & Travaux Publics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ATLAS CONSTRUCTION SARL | Bâtiments & Travaux Publics",
    description: site.description,
    images: [`${siteUrl}/images/hero-1.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  description: site.description,
  email: company.email,
  telephone: company.phoneE164,
  foundingLocation: {
    "@type": "Place",
    name: `${company.city}, ${company.province}`,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "11, Avenue Feu Rouge, Immeuble Le Pigeon, Quartier La Botte",
    addressLocality: company.city,
    addressRegion: company.province,
    addressCountry: "CD",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: company.phoneE164,
    contactType: "customer service",
    email: company.email,
    areaServed: "CD",
  },
  identifier: company.identifiant,
};

const jsonLd = `${JSON.stringify(organizationSchema)}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        {children}
      </body>
    </html>
  );
}
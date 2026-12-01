import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";

import { hub } from "@/content/hub";
import { site } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "500",
  style: "italic",
  variable: "--font-fraunces",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: hub.meta.title,
    template: `%s · ${site.meta.siteName}`,
  },
  description: hub.meta.description,
  applicationName: hub.meta.siteName,
  authors: [{ name: site.meta.author }],
  creator: site.meta.author,
  keywords: [...site.meta.keywords],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "/",
    siteName: hub.meta.siteName,
    title: hub.meta.ogTitle,
    description: hub.meta.ogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: hub.meta.ogTitle,
    description: hub.meta.ogDescription,
  },
  robots: { index: true, follow: true },
  category: "business",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: hub.meta.siteName,
  alternateName: site.meta.siteName,
  description: hub.meta.description,
  url: siteUrl,
  email: site.contact.email,
  telephone: site.contact.phoneE164,
  inLanguage: "es-CO",
  areaServed: {
    "@type": "Country",
    name: "Colombia",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bogotá",
    addressRegion: "Bogotá D.C.",
    addressCountry: "CO",
  },
  founder: {
    "@type": "Person",
    name: site.meta.author,
    sameAs: [site.contact.linkedin],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${inter.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="min-h-full bg-void font-sans text-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}

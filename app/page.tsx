import type { Metadata } from "next";

import { Contact } from "@/components/contact";
import { DiagnosticsStart } from "@/components/diagnostics-start";
import { Faq } from "@/components/faq";
import { HubCases } from "@/components/hub-cases";
import { HubHero } from "@/components/hub-hero";
import { PillarStrip } from "@/components/pillar-strip";
import { SiteFrame } from "@/components/site-frame";
import { hub } from "@/content/hub";

export const metadata: Metadata = {
  title: { absolute: hub.meta.title },
  description: hub.meta.description,
  keywords: [...hub.meta.keywords],
  alternates: { canonical: "/" },
  openGraph: {
    title: hub.meta.ogTitle,
    description: hub.meta.ogDescription,
    url: "/",
    locale: "es_CO",
  },
  twitter: {
    title: hub.meta.ogTitle,
    description: hub.meta.ogDescription,
  },
};

export default function Home() {
  return (
    <SiteFrame>
      <HubHero />
      <DiagnosticsStart />
      <PillarStrip />
      <HubCases />
      <Faq />
      <Contact />
    </SiteFrame>
  );
}

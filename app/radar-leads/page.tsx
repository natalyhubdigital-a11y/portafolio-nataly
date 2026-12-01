import { ActionLink } from "@/components/action-link";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { SiteFrame } from "@/components/site-frame";
import { hub } from "@/content/hub";
import { radar } from "@/content/radar";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(hub.leads.meta.title, hub.leads.meta.description, "/radar-leads");

export default function RadarLeadsPage() {
  return (
    <SiteFrame>
      <PageHero
        eyebrow={hub.leads.hero.eyebrow}
        titleBefore={hub.leads.hero.titleBefore}
        titlePayoff={hub.leads.hero.titlePayoff}
        subtitle={hub.leads.summary}
        note={hub.leads.priceNote}
        actions={[
          { href: site.contact.whatsappUrl, label: hub.leads.pageCta, tone: "primary", external: true },
          { href: "/contacto", label: hub.leads.contactCta, tone: "secondary" },
        ]}
      />
      <Section
        id="que-mide"
        eyebrow={hub.leads.includes.eyebrow}
        title={hub.leads.includes.title}
        intro={hub.leads.includes.intro}
        tone="charcoal"
      >
        <ul className="mt-14 grid gap-4 md:grid-cols-2">
          {hub.leads.measures.map((item) => (
            <li key={item} className="rounded-[10px] bg-void p-6 md:p-8">
              <p className="text-base leading-relaxed text-white">{item}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[52ch] text-base leading-relaxed text-secondary">{hub.leads.delivery}</p>
        <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-tertiary">{hub.leads.ctaNote}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ActionLink href={site.contact.whatsappUrl} external>
            {radar.hero.secondaryCta}
          </ActionLink>
          <ActionLink href="/contacto" tone="secondary">
            {hub.leads.contactCta}
          </ActionLink>
        </div>
      </Section>
    </SiteFrame>
  );
}

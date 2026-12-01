import { ActionLink } from "@/components/action-link";
import { CaseList } from "@/components/hub-cases";
import { PageHero } from "@/components/page-hero";
import { Process } from "@/components/process";
import { Section } from "@/components/section";
import { SiteFrame } from "@/components/site-frame";
import { hub } from "@/content/hub";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(hub.crm.meta.title, hub.crm.meta.description, "/crm");

export default function CrmPage() {
  return (
    <SiteFrame>
      <PageHero
        eyebrow={hub.crm.hero.eyebrow}
        titleBefore={hub.crm.hero.titleBefore}
        titlePayoff={hub.crm.hero.titlePayoff}
        subtitle={hub.crm.hero.subtitle}
        note={hub.crm.thesis}
        actions={[{ href: "/radar-leads", label: hub.crm.next.cta, tone: "primary" }]}
      />
      <Process />
      <Section id="casos-crm" eyebrow={hub.cases.eyebrow} title={hub.cases.title} intro={hub.cases.intro} tone="charcoal">
        <CaseList />
      </Section>
      <Section id="siguiente" eyebrow={hub.crm.next.eyebrow} title={hub.crm.next.title} intro={hub.crm.next.intro}>
        <div className="mt-8">
          <ActionLink href="/radar-leads">{hub.crm.next.cta}</ActionLink>
        </div>
      </Section>
    </SiteFrame>
  );
}

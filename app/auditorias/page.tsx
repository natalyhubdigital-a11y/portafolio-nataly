import { ActionLink } from "@/components/action-link";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { SiteFrame } from "@/components/site-frame";
import { hub } from "@/content/hub";
import { radar } from "@/content/radar";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(hub.auditorias.meta.title, hub.auditorias.meta.description, "/auditorias");

export default function AuditoriasPage() {
  return (
    <SiteFrame>
      <PageHero
        eyebrow={hub.auditorias.hero.eyebrow}
        titleBefore={hub.auditorias.hero.titleBefore}
        titlePayoff={hub.auditorias.hero.titlePayoff}
        subtitle={hub.auditorias.hero.subtitle}
        actions={[{ href: hub.nav.ctaHref, label: hub.nav.cta, tone: "primary" }]}
      />
      <Section
        id="diagnosticos"
        eyebrow={hub.auditorias.productsEyebrow}
        title={hub.auditorias.productsTitle}
        intro={hub.auditorias.productsIntro}
        tone="charcoal"
      >
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          <li className="flex flex-col rounded-[10px] bg-void p-6 md:p-8">
            <h3 className="text-xl font-medium text-white">Radar de Visibilidad</h3>
            <p className="mt-3 flex-1 text-base leading-relaxed text-secondary">{radar.hero.subtitle}</p>
            <ActionLink href="/radar" className="mt-6 self-start">
              {radar.home.cta}
            </ActionLink>
          </li>
          <li className="flex flex-col rounded-[10px] bg-void p-6 md:p-8">
            <h3 className="text-xl font-medium text-white">{hub.leads.name}</h3>
            <p className="mt-3 text-base leading-relaxed text-secondary">{hub.leads.summary}</p>
            <p className="mt-3 text-sm font-medium uppercase tracking-[0.12em] text-cream">{hub.leads.priceNote}</p>
            <ActionLink href="/radar-leads" className="mt-6 self-start">
              {hub.leads.cardCta}
            </ActionLink>
          </li>
        </ul>
      </Section>
      <Section
        id="acompanamiento"
        eyebrow={hub.auditorias.accompaniment.eyebrow}
        title={hub.auditorias.accompaniment.title}
        intro={hub.auditorias.accompaniment.intro}
      >
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          <li className="rounded-[10px] border border-graphite p-6 md:p-8">
            <h3 className="text-xl font-medium text-white">{hub.auditorias.advisory.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-secondary">{hub.auditorias.advisory.body}</p>
          </li>
          <li className="rounded-[10px] border border-graphite p-6 md:p-8">
            <h3 className="text-xl font-medium text-white">{hub.auditorias.mentoring.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-secondary">{hub.auditorias.mentoring.body}</p>
          </li>
        </ul>
        <div className="mt-8">
          <ActionLink href={hub.nav.ctaHref}>{hub.nav.cta}</ActionLink>
        </div>
      </Section>
    </SiteFrame>
  );
}

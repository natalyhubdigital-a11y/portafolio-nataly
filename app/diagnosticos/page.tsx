import { DiagnosticCards, PainList } from "@/components/diagnostics-start";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { SiteFrame } from "@/components/site-frame";
import { hub } from "@/content/hub";
import { radar } from "@/content/radar";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(
  hub.diagnosticos.meta.title,
  hub.diagnosticos.meta.description,
  "/diagnosticos",
);

export default function DiagnosticosPage() {
  return (
    <SiteFrame>
      <PageHero
        eyebrow={hub.diagnosticos.hero.eyebrow}
        titleBefore={hub.diagnosticos.hero.titleBefore}
        titlePayoff={hub.diagnosticos.hero.titlePayoff}
        subtitle={hub.diagnosticos.hero.subtitle}
        actions={[
          { href: "/radar", label: radar.home.cta, tone: "primary" },
          { href: "/radar-leads", label: hub.leads.cardCta, tone: "secondary" },
        ]}
      />
      <Section
        id="comparar"
        eyebrow={hub.diagnosticos.compare.eyebrow}
        title={hub.diagnosticos.compare.title}
        intro={hub.diagnosticos.compare.intro}
        tone="charcoal"
      >
        <DiagnosticCards />
      </Section>
      <Section
        id="plazos"
        eyebrow={hub.diagnosticos.plazos.eyebrow}
        title={hub.diagnosticos.plazos.title}
        intro={hub.diagnosticos.plazos.intro}
      >
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          <li className="rounded-[10px] border border-graphite p-6">
            <h3 className="text-xl font-medium text-white">Radar de Visibilidad</h3>
            <p className="mt-3 text-base leading-relaxed text-secondary">{radar.home.points[2]}</p>
          </li>
          <li className="rounded-[10px] border border-graphite p-6">
            <h3 className="text-xl font-medium text-white">{hub.leads.name}</h3>
            <p className="mt-3 text-base leading-relaxed text-secondary">{hub.leads.delivery}</p>
            <p className="mt-3 text-sm font-medium uppercase tracking-[0.12em] text-cream">{hub.leads.priceNote}</p>
          </li>
        </ul>
      </Section>
      <Section
        id="dolor"
        eyebrow={hub.diagnosticos.pains.eyebrow}
        title={hub.diagnosticos.pains.title}
        intro={hub.diagnosticos.pains.intro}
        tone="charcoal"
      >
        <PainList />
      </Section>
    </SiteFrame>
  );
}

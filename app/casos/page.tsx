import { ActionLink } from "@/components/action-link";
import { CaseList } from "@/components/hub-cases";
import { PageHero } from "@/components/page-hero";
import { SiteFrame } from "@/components/site-frame";
import { hub } from "@/content/hub";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(hub.cases.meta.title, hub.cases.meta.description, "/casos");

export default function CasosPage() {
  return (
    <SiteFrame>
      <PageHero
        eyebrow={hub.cases.hero.eyebrow}
        titleBefore={hub.cases.hero.titleBefore}
        titlePayoff={hub.cases.hero.titlePayoff}
        subtitle={hub.cases.hero.subtitle}
        actions={[{ href: hub.nav.ctaHref, label: hub.nav.cta, tone: "primary" }]}
      />
      <section className="bg-charcoal" aria-labelledby="lista-casos">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <h2 id="lista-casos" className="max-w-[46rem] text-[clamp(2rem,5vw,3.5rem)] font-light leading-[1.05] tracking-[-0.04em] text-balance text-white">
            {hub.cases.title}
          </h2>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-secondary">{hub.cases.intro}</p>
          <CaseList />
          <div className="mt-8">
            <ActionLink href={hub.nav.ctaHref}>{hub.nav.cta}</ActionLink>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}

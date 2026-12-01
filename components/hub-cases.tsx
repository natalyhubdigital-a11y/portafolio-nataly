import { ActionLink } from "@/components/action-link";
import { Section } from "@/components/section";
import { hub } from "@/content/hub";

export function CaseList() {
  return (
    <ul className="mt-10 grid gap-4 md:grid-cols-3">
      {hub.cases.items.map((item) => (
        <li key={item.id} className="flex flex-col rounded-[10px] border border-graphite p-6">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-cream">{item.pillar}</p>
          <h3 className="mt-3 text-xl font-medium text-white">{item.title}</h3>
          <p className="mt-3 flex-1 text-base leading-relaxed text-secondary">{item.body}</p>
          <ActionLink href={item.pillarHref} tone="text" className="mt-5 self-start text-sm">
            {item.pillar}
          </ActionLink>
        </li>
      ))}
    </ul>
  );
}

export function HubCases() {
  return (
    <Section id="casos" eyebrow={hub.cases.eyebrow} title={hub.cases.title} intro={hub.cases.intro} tone="charcoal">
      <CaseList />
      <div className="mt-8">
        <ActionLink href={hub.nav.ctaHref}>{hub.nav.cta}</ActionLink>
      </div>
    </Section>
  );
}

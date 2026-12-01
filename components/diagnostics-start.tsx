import { ActionLink } from "@/components/action-link";
import { Section } from "@/components/section";
import { hub } from "@/content/hub";
import { radar } from "@/content/radar";

function painCta(href: string) {
  if (href === "/radar") return radar.home.cta;
  if (href === "/radar-leads") return hub.leads.cardCta;
  if (href === "/contacto") return hub.leads.contactCta;
  return hub.nav.cta;
}

export function DiagnosticCards() {
  return (
    <ul className="mt-10 grid gap-4 lg:grid-cols-2">
      <li className="flex flex-col rounded-[10px] bg-void p-6 md:p-8">
        <h3 className="text-xl font-medium text-white">Radar de Visibilidad</h3>
        <p className="mt-3 text-base leading-relaxed text-secondary">{radar.home.intro}</p>
        <ul className="mt-5 space-y-2 text-sm leading-relaxed text-white">
          {radar.home.points.map((point) => (
            <li key={point} className="flex gap-2">
              <span aria-hidden="true" className="text-cream">
                ·
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <ActionLink href="/radar" className="mt-6 self-start">
          {radar.home.cta}
        </ActionLink>
      </li>
      <li className="flex flex-col rounded-[10px] bg-void p-6 md:p-8">
        <h3 className="text-xl font-medium text-white">{hub.leads.name}</h3>
        <p className="mt-3 text-base leading-relaxed text-secondary">{hub.leads.summary}</p>
        <p className="mt-3 text-base leading-relaxed text-secondary">{hub.leads.delivery}</p>
        <p className="mt-3 text-sm font-medium uppercase tracking-[0.12em] text-cream">{hub.leads.priceNote}</p>
        <ul className="mt-5 space-y-2 text-sm leading-relaxed text-white">
          {hub.leads.measures.map((point) => (
            <li key={point} className="flex gap-2">
              <span aria-hidden="true" className="text-cream">
                ·
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <ActionLink href="/radar-leads" className="mt-6 self-start">
          {hub.leads.cardCta}
        </ActionLink>
      </li>
    </ul>
  );
}

export function PainList() {
  return (
    <ul className="mt-10 grid gap-4 md:grid-cols-2">
      {hub.start.pains.map((item) => (
        <li key={item.pain} className="flex flex-col rounded-[10px] border border-graphite p-6">
          <p className="text-base leading-relaxed text-white">{item.pain}</p>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            {item.diagnostic}
            <span aria-hidden="true"> · </span>
            {item.pillar}
          </p>
          <ActionLink href={item.href} tone="text" className="mt-4 self-start text-sm">
            {painCta(item.href)}
          </ActionLink>
        </li>
      ))}
    </ul>
  );
}

export function DiagnosticsStart() {
  return (
    <Section
      id="auditoria"
      eyebrow={hub.start.eyebrow}
      title={hub.start.title}
      intro={hub.start.intro}
      tone="charcoal"
    >
      <DiagnosticCards />
      <div className="mt-8">
        <ActionLink href="/diagnosticos" tone="secondary">
          {hub.start.compareCta}
        </ActionLink>
      </div>
      <h3 className="mt-16 text-2xl font-light tracking-[-0.03em] text-white">{hub.start.painsTitle}</h3>
      <PainList />
    </Section>
  );
}

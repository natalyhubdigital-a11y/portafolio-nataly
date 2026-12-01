import { ActionLink } from "@/components/action-link";
import { Section } from "@/components/section";
import { hub } from "@/content/hub";

export function PillarStrip() {
  return (
    <Section id="pilares" eyebrow={hub.pillars.eyebrow} title={hub.pillars.title} intro={hub.pillars.intro}>
      <ul className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {hub.pillars.items.map((pillar) => (
          <li
            key={pillar.id}
            id={pillar.id}
            className="flex scroll-mt-28 flex-col rounded-[10px] border border-graphite p-6 md:p-8"
          >
            <p className="font-display text-3xl italic text-cream">{pillar.number}</p>
            <h3 className="mt-4 text-xl font-medium text-white">{pillar.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-secondary">{pillar.summary}</p>
            {pillar.href ? (
              <ActionLink href={pillar.href} tone="text" className="mt-5 self-start text-sm">
                {pillar.linkLabel}
              </ActionLink>
            ) : (
              <>
                <p className="mt-5 text-sm leading-relaxed text-tertiary">{hub.pillars.later}</p>
                <ActionLink href={hub.nav.ctaHref} tone="text" className="mt-3 self-start text-sm">
                  {hub.nav.cta}
                </ActionLink>
              </>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

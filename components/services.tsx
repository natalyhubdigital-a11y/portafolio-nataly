import { site } from "@/content/site";

import { Section } from "@/components/section";

export function Services() {
  return (
    <Section
      id="servicios"
      eyebrow={site.services.eyebrow}
      title={site.services.title}
      intro={site.services.intro}
      tone="charcoal"
    >
      <ul className="mt-14 grid gap-4 md:grid-cols-3">
        {site.services.items.map((item) => (
          <li key={item.title} className="rounded-[10px] bg-void p-6 md:p-8">
            <h3 className="text-xl font-medium leading-snug text-white">{item.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-secondary">{item.summary}</p>
            <p className="mt-3 text-base leading-relaxed text-secondary">{item.body}</p>
            <ul className="mt-5 space-y-2 text-sm leading-relaxed text-white">
              {item.includes.map((point) => (
                <li key={point} className="flex gap-2">
                  <span aria-hidden="true" className="text-cream">
                    ·
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}

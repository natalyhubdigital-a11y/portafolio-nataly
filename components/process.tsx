import { site } from "@/content/site";

import { Section } from "@/components/section";

export function Process() {
  return (
    <Section
      id="proceso"
      eyebrow={site.process.eyebrow}
      title={site.process.title}
      intro={site.process.intro}
    >
      <ol className="mt-14 grid gap-4 md:grid-cols-2">
        {site.process.steps.map((step) => (
          <li key={step.number} className="rounded-[10px] border border-graphite p-6 md:p-8">
            <p className="font-display text-3xl italic text-cream">{step.number}</p>
            <h3 className="mt-4 text-xl font-medium text-white">{step.title}</h3>
            <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-secondary">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

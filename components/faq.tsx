import { hub } from "@/content/hub";
import { radar } from "@/content/radar";
import { site } from "@/content/site";

import { Section } from "@/components/section";

export function Faq() {
  return (
    <Section id="preguntas" eyebrow={site.faq.eyebrow} title={site.faq.title} intro={site.faq.intro}>
      <div className="mt-12 border-b border-graphite">
        {[...site.faq.items, ...hub.faq.items, radar.faq].map((item) => (
          <details key={item.question} className="group border-t border-graphite">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
              <h3 className="text-lg font-medium text-white">{item.question}</h3>
              <span aria-hidden="true" className="text-2xl leading-none text-cream group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="max-w-[62ch] pb-5 text-base leading-relaxed text-secondary">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

import Image from "next/image";

import { site } from "@/content/site";

import { Section } from "@/components/section";

export function About() {
  return (
    <Section id="acerca" eyebrow={site.about.eyebrow} title={site.about.title}>
      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <figure className="max-w-xs">
            <Image
              src={site.about.image}
              alt={site.about.imageAlt}
              width={1024}
              height={1024}
              sizes="320px"
              className="aspect-[4/5] w-full rounded-[10px] object-cover"
            />
            <figcaption className="mt-3 text-xs uppercase tracking-[0.12em] text-tertiary">
              {site.about.imageCredit}
            </figcaption>
          </figure>
          <div className="mt-8 space-y-4">
            {site.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-[52ch] text-lg leading-relaxed text-secondary">
                {paragraph}
              </p>
            ))}
          </div>
          <dl className="mt-8 space-y-3">
            {site.about.facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[7.5rem_1fr] gap-3">
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-tertiary">
                  {fact.label}
                </dt>
                <dd className="text-base text-white">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-[10px] bg-charcoal p-6 md:p-8">
          <h3 className="text-base font-medium text-white">{site.about.stackTitle}</h3>
          <div className="mt-6 space-y-5">
            {site.about.stack.map((group) => (
              <div key={group.label}>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-tertiary">
                  {group.label}
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium uppercase tracking-[0.08em] text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

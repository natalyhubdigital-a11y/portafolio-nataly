import Link from "next/link";

import { radar } from "@/content/radar";

import { Section } from "@/components/section";

export function RadarTeaser() {
  return (
    <Section
      id="radar"
      eyebrow={radar.home.eyebrow}
      title={radar.home.title}
      intro={radar.home.intro}
      tone="charcoal"
    >
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {radar.home.points.map((point) => (
          <li key={point} className="rounded-[10px] border border-graphite p-6 text-base leading-relaxed text-white">
            {point}
          </li>
        ))}
      </ul>
      <Link
        href="/radar"
        className="mt-8 inline-flex h-12 items-center rounded-full bg-cream px-6 font-medium text-void motion-safe:transition motion-safe:hover:-translate-y-px"
      >
        {radar.home.cta}
      </Link>
    </Section>
  );
}

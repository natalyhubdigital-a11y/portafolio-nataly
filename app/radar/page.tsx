import type { Metadata } from "next";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { RadarForm } from "@/components/radar-form";
import { Section } from "@/components/section";
import { radar } from "@/content/radar";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: radar.meta.title,
  description: radar.meta.description,
  alternates: { canonical: "/radar" },
  openGraph: {
    title: radar.meta.ogTitle,
    description: radar.meta.ogDescription,
    url: "/radar",
    locale: "es_CO",
  },
  twitter: {
    title: radar.meta.ogTitle,
    description: radar.meta.ogDescription,
  },
};

export default function RadarPage() {
  return (
    <>
      <Header />
      <main id="contenido">
        <section className="pb-20 pt-32 md:pb-28 md:pt-40">
          <div className="mx-auto max-w-[1200px] px-6">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-tertiary">{radar.hero.eyebrow}</p>
            <h1 className="mt-4 max-w-[12ch] text-[clamp(2.7rem,8vw,6.4rem)] font-light leading-[0.98] tracking-[-0.035em] text-balance text-white">
              {radar.hero.titleBefore}{" "}
              <em className="font-display text-[0.92em] font-medium italic">{radar.hero.titlePayoff}</em>
            </h1>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-secondary md:text-xl">{radar.hero.subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#pedir"
                className="inline-flex h-12 items-center justify-center rounded-full bg-cream px-6 font-medium text-void motion-safe:transition motion-safe:hover:-translate-y-px"
              >
                {radar.hero.primaryCta}
              </a>
              <a
                href={site.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white px-5 font-medium text-white hover:bg-white/10"
              >
                {radar.hero.secondaryCta}
              </a>
            </div>
            <p className="mt-6 max-w-[46ch] text-sm leading-relaxed text-tertiary">{radar.hero.note}</p>
          </div>
        </section>

        <Section
          id="que-incluye"
          eyebrow={radar.includes.eyebrow}
          title={radar.includes.title}
          intro={radar.includes.intro}
          tone="charcoal"
        >
          <ul className="mt-14 grid gap-4 md:grid-cols-2">
            {radar.includes.items.map((item) => (
              <li key={item.title} className="rounded-[10px] bg-void p-6 md:p-8">
                <h3 className="text-xl font-medium leading-snug text-white">{item.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-secondary">{item.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="pedir" eyebrow={radar.form.sectionEyebrow} title={radar.form.sectionTitle} intro={radar.form.sectionIntro}>
          <div className="mt-12 max-w-3xl">
            <RadarForm />
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}

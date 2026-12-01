import Image from "next/image";
import Link from "next/link";

import { radar } from "@/content/radar";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[100svh] items-end overflow-hidden">
      <Image
        src={site.images.hero}
        alt={site.hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_22%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/35" />
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-16 pt-32 md:pb-20">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-secondary">
          {site.hero.eyebrow}
        </p>
        <h1 className="mt-4 max-w-[14ch] text-[clamp(2.7rem,8vw,6.4rem)] font-light leading-[0.98] tracking-[-0.035em] text-balance text-white">
          {site.hero.titleBefore}{" "}
          <em className="font-display text-[0.92em] font-medium italic">{site.hero.titlePayoff}</em>
        </h1>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-secondary md:text-xl">
          {site.hero.subtitle}
        </p>
        <dl className="mt-8 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
          {site.hero.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <dd className="order-1 text-xl font-medium text-white">{stat.value}</dd>
              <dt className="order-2 mt-1 text-xs font-medium uppercase tracking-[0.12em] text-tertiary">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
        <p className="mt-3 max-w-[46ch] text-xs uppercase tracking-[0.12em] text-tertiary">
          {site.hero.statsLabel}. {site.hero.statsNote}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link
            href="/radar"
            className="inline-flex h-12 items-center justify-center rounded-full bg-cream px-6 font-medium text-void motion-safe:transition motion-safe:hover:-translate-y-px"
          >
            {radar.home.heroCta}
          </Link>
          <Link
            href="/radar#pedir"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white px-5 font-medium text-white hover:bg-white/10"
          >
            {site.hero.primaryCta}
          </Link>
          <a
            href="#casos"
            className="inline-flex h-12 items-center justify-center px-2 font-medium text-white underline decoration-graphite underline-offset-4 hover:text-cream hover:decoration-cream"
          >
            {site.hero.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}

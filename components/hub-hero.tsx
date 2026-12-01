import Image from "next/image";

import { ActionLink } from "@/components/action-link";
import { hub } from "@/content/hub";
import { site } from "@/content/site";

export function HubHero() {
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
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-secondary">{hub.hero.eyebrow}</p>
        <h1 className="mt-4 max-w-[14ch] text-[clamp(2.7rem,8vw,6.4rem)] font-light leading-[0.98] tracking-[-0.035em] text-balance text-white">
          {hub.hero.titleBefore}{" "}
          <em className="font-display text-[0.92em] font-medium italic">{hub.hero.titlePayoff}</em>
        </h1>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-secondary md:text-xl">{hub.hero.subtitle}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <ActionLink href={hub.nav.ctaHref}>{hub.nav.cta}</ActionLink>
          <ActionLink href="#auditoria" tone="secondary">
            {hub.hero.secondaryCta}
          </ActionLink>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

import { site } from "@/content/site";

import { Section } from "@/components/section";

export function Cases() {
  return (
    <Section
      id="casos"
      eyebrow={site.cases.eyebrow}
      title={site.cases.title}
      intro={site.cases.intro}
      tone="charcoal"
    >
      <ul className="mt-14 grid gap-4 md:grid-cols-2">
        {site.cases.items.map((item) => (
          <li key={item.title} className="relative flex min-h-80 flex-col justify-end overflow-hidden rounded-[10px]">
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover brightness-90 contrast-105 saturate-75 sepia-[.12]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/10" />
            <div className="relative z-10 flex flex-1 flex-col justify-end p-6">
              <p className="absolute right-4 top-4 rounded-full bg-white/10 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur">
                {item.badge}
              </p>
              <h3 className="max-w-[28ch] text-xl font-medium text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">{item.summary}</p>
              <details className="group mt-4">
                <summary className="inline-flex min-h-11 cursor-pointer list-none items-center rounded-full border border-white px-4 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-white/10 [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">{site.cases.more}</span>
                  <span className="hidden group-open:inline">{site.cases.less}</span>
                </summary>
                <p className="max-w-[52ch] pt-4 text-base leading-relaxed text-white">{item.detail}</p>
              </details>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs uppercase tracking-[0.12em] text-tertiary">{site.cases.photoCredit}</p>
    </Section>
  );
}

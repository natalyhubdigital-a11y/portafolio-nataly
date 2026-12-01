import Link from "next/link";

import { radar } from "@/content/radar";
import { site } from "@/content/site";

import { LeadForm } from "@/components/lead-form";
import { Section } from "@/components/section";

export function Contact() {
  return (
    <Section
      id="auditoria"
      eyebrow={site.contact.eyebrow}
      title={site.contact.title}
      intro={site.contact.intro}
    >
      <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-secondary">
        {radar.home.contactNote}{" "}
        <Link
          href="/radar"
          className="text-white underline decoration-graphite underline-offset-4 hover:text-cream hover:decoration-cream"
        >
          {radar.home.contactCta}
        </Link>
      </p>
      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="order-2 lg:order-1">
          <ul className="space-y-6">
            <li>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-tertiary">
                {site.contact.emailLabel}
              </p>
              <a
                href={`mailto:${site.contact.email}`}
                className="mt-1 inline-block text-lg text-white underline decoration-graphite underline-offset-4 hover:text-cream hover:decoration-cream"
              >
                {site.contact.email}
              </a>
            </li>
            <li>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-tertiary">
                {site.contact.phoneLabel}
              </p>
              <a
                href={`tel:${site.contact.phoneE164}`}
                className="mt-1 inline-block text-lg text-white underline decoration-graphite underline-offset-4 hover:text-cream hover:decoration-cream"
              >
                {site.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-tertiary">
                {site.contact.whatsappLabel}
              </p>
              <a
                href={site.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-lg text-white underline decoration-graphite underline-offset-4 hover:text-cream hover:decoration-cream"
              >
                {site.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-tertiary">
                {site.contact.linkedinLabel}
              </p>
              <a
                href={site.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block break-all text-lg text-white underline decoration-graphite underline-offset-4 hover:text-cream hover:decoration-cream"
              >
                {site.contact.linkedinDisplay}
              </a>
            </li>
            <li>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-tertiary">
                {site.contact.baseLabel}
              </p>
              <p className="mt-1 text-lg text-white">{site.contact.base}</p>
            </li>
          </ul>
        </div>
        <div className="order-1 lg:order-2">
          <LeadForm />
        </div>
      </div>
    </Section>
  );
}

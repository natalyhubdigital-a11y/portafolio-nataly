import { ActionLink } from "@/components/action-link";
import { Section } from "@/components/section";
import { hub } from "@/content/hub";
import { radar } from "@/content/radar";
import { site } from "@/content/site";

export function ContactChannels() {
  return (
    <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:max-w-3xl">
      <li>
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-tertiary">{site.contact.emailLabel}</p>
        <a
          href={`mailto:${site.contact.email}`}
          className="mt-1 inline-block text-lg text-white underline decoration-graphite underline-offset-4 hover:text-cream hover:decoration-cream"
        >
          {site.contact.email}
        </a>
      </li>
      <li>
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-tertiary">{site.contact.phoneLabel}</p>
        <a
          href={`tel:${site.contact.phoneE164}`}
          className="mt-1 inline-block text-lg text-white underline decoration-graphite underline-offset-4 hover:text-cream hover:decoration-cream"
        >
          {site.contact.phoneDisplay}
        </a>
      </li>
      <li>
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-tertiary">{site.contact.whatsappLabel}</p>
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
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-tertiary">{site.contact.linkedinLabel}</p>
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
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-tertiary">{site.contact.baseLabel}</p>
        <p className="mt-1 text-lg text-white">{site.contact.base}</p>
      </li>
    </ul>
  );
}

type ContactProps = {
  headingLevel?: "h1" | "h2";
};

export function Contact({ headingLevel = "h2" }: ContactProps) {
  return (
    <Section
      id="contacto"
      eyebrow={hub.contact.eyebrow}
      title={hub.contact.title}
      intro={hub.contact.intro}
      tone="charcoal"
      headingLevel={headingLevel}
    >
      <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-secondary">{hub.contact.response}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <ActionLink href={site.contact.whatsappUrl} external>
          {radar.hero.secondaryCta}
        </ActionLink>
        <ActionLink href={hub.nav.ctaHref} tone="secondary">
          {hub.nav.cta}
        </ActionLink>
      </div>
      <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-secondary">
        {radar.home.contactNote}{" "}
        <ActionLink href="/radar" tone="text">
          {radar.home.contactCta}
        </ActionLink>
      </p>
      <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-secondary">
        {hub.contact.leadsNote}{" "}
        <ActionLink href="/radar-leads" tone="text">
          {hub.leads.cardCta}
        </ActionLink>
      </p>
      <ContactChannels />
    </Section>
  );
}

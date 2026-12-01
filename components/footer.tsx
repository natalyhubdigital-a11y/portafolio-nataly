import Link from "next/link";

import { hub, hubCopyStatus } from "@/content/hub";
import { radar } from "@/content/radar";
import { copyStatus, site } from "@/content/site";

const linkClass =
  "underline decoration-graphite underline-offset-4 hover:text-cream hover:decoration-cream";

export function Footer() {
  const year = 2026;
  const pages = [
    { href: hub.nav.ctaHref, label: hub.nav.cta },
    { href: "/radar", label: radar.home.footerLabel },
    { href: "/radar-leads", label: hub.leads.name },
    ...hub.nav.links,
  ];

  return (
    <footer className="border-t border-graphite bg-void">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <p className="max-w-[16ch] text-[clamp(2rem,6vw,4rem)] font-light leading-[1.05] tracking-[-0.03em] text-white">
          {site.footer.lineBefore} <em className="font-display font-medium italic">{site.footer.payoff}</em>.
        </p>
        <nav aria-label={hub.nav.label} className="mt-8">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-base sm:grid-cols-3">
            {pages.map((link) => (
              <li key={link.href}>
                {link.href.includes("#") ? (
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                ) : (
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <ul className="mt-8 flex flex-col gap-3 text-base sm:flex-row sm:flex-wrap sm:gap-x-6">
          <li>
            <a href={`mailto:${site.contact.email}`} className={linkClass}>
              {site.contact.email}
            </a>
          </li>
          <li>
            <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`tel:${site.contact.phoneE164}`} className={linkClass}>
              {site.contact.phoneDisplay}
            </a>
          </li>
        </ul>
        <p className="mt-12 text-xs uppercase tracking-[0.12em] text-tertiary">
          {site.footer.rights} © {year}
          <span aria-hidden="true"> · </span>
          {hub.meta.siteName}
        </p>
        <p className="mt-2 text-xs uppercase tracking-[0.12em] text-tertiary">{copyStatus.note}</p>
        <p className="mt-2 text-xs uppercase tracking-[0.12em] text-tertiary">{hubCopyStatus.note}</p>
      </div>
    </footer>
  );
}

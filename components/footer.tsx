import Link from "next/link";

import { radar } from "@/content/radar";
import { copyStatus, site } from "@/content/site";

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-graphite bg-void">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <p className="max-w-[16ch] text-[clamp(2rem,6vw,4rem)] font-light leading-[1.05] tracking-[-0.03em] text-white">
          {site.footer.lineBefore} <em className="font-display font-medium italic">{site.footer.payoff}</em>.
        </p>
        <ul className="mt-8 flex flex-col gap-3 text-base sm:flex-row sm:flex-wrap sm:gap-x-6">
          <li>
            <Link
              href="/radar"
              className="underline decoration-graphite underline-offset-4 hover:text-cream hover:decoration-cream"
            >
              {radar.home.footerLabel}
            </Link>
          </li>
          <li>
            <a
              href={`mailto:${site.contact.email}`}
              className="underline decoration-graphite underline-offset-4 hover:text-cream hover:decoration-cream"
            >
              {site.contact.email}
            </a>
          </li>
          <li>
            <a
              href={site.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-graphite underline-offset-4 hover:text-cream hover:decoration-cream"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={`tel:${site.contact.phoneE164}`}
              className="underline decoration-graphite underline-offset-4 hover:text-cream hover:decoration-cream"
            >
              {site.contact.phoneDisplay}
            </a>
          </li>
        </ul>
        <p className="mt-12 text-xs uppercase tracking-[0.12em] text-tertiary">
          {site.footer.rights} © {year}
        </p>
        <p className="mt-2 text-xs uppercase tracking-[0.12em] text-tertiary">{copyStatus.note}</p>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { radar } from "@/content/radar";
import { site } from "@/content/site";

function siteHref(href: string): string {
  return href.startsWith("#") ? `/${href}` : href;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 40;
      setScrolled((current) => (current === next ? current : next));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    const main = document.getElementById("contenido");
    const footer = document.querySelector("footer");
    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    panelRef.current?.querySelector("a")?.focus();
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
    buttonRef.current?.focus();
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-colors ${scrolled || open ? "bg-void" : "bg-transparent"}`}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-40 focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-void"
      >
        {site.nav.skip}
      </a>
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 py-4 md:py-5">
        <Link href="/#inicio" className="text-base font-medium tracking-wide text-white">
          <span className="lg:hidden">{site.nav.mark}</span>
          <span className="hidden lg:inline">{site.nav.wordmark}</span>
        </Link>
        <nav aria-label={site.nav.wordmark} className="hidden items-center gap-5 lg:flex">
          <ul className="flex items-center gap-5">
            {site.nav.links.map((link) => (
              <li key={link.href}>
                <Link href={siteHref(link.href)} className="text-[15px] font-medium text-white hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/radar" className="text-[15px] font-medium text-white hover:text-cream">
                {radar.home.navLabel}
              </Link>
            </li>
          </ul>
          <Link
            href="/radar"
            className="inline-flex h-10 items-center rounded-full bg-cream px-5 text-[15px] font-medium text-void"
          >
            {radar.home.navCta}
          </Link>
        </nav>
        <button
          ref={buttonRef}
          type="button"
          className="inline-flex h-11 items-center rounded-full border border-white px-4 text-sm font-medium text-white lg:hidden"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? site.nav.menuClose : site.nav.menuOpen}
        </button>
      </div>
      {open ? (
        <div
          id={panelId}
          ref={panelRef}
          className="fixed inset-x-0 bottom-0 top-[4.75rem] z-20 overflow-y-auto border-t border-graphite bg-void px-6 py-6 lg:hidden"
        >
          <nav aria-label={site.nav.wordmark}>
            <ul className="flex flex-col">
              {site.nav.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={siteHref(link.href)}
                    className="block py-3 text-lg text-white"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/radar" className="block py-3 text-lg text-white" onClick={closeMenu}>
                  {radar.home.navLabel}
                </Link>
              </li>
            </ul>
            <Link
              href="/radar"
              className="mt-3 inline-flex h-11 items-center rounded-full bg-cream px-5 font-medium text-void"
              onClick={closeMenu}
            >
              {radar.home.navCta}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

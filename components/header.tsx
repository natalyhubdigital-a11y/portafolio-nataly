"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { hubNav } from "@/content/nav";
import { site } from "@/content/site";

function isHash(href: string) {
  return href.includes("#");
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const pathname = usePathname();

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
    <header className={`fixed inset-x-0 top-0 z-30 ${scrolled || open ? "bg-void" : "bg-transparent"}`}>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-40 focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-void"
      >
        {site.nav.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 md:h-20">
        <Link href="/#inicio" className="shrink-0 text-base font-medium tracking-wide text-white">
          <span className="lg:hidden">{site.nav.mark}</span>
          <span className="hidden lg:inline">{site.nav.wordmark}</span>
        </Link>
        <nav aria-label={hubNav.label} className="hidden items-center gap-3 xl:flex">
          <ul className="flex items-center gap-3">
            {hubNav.links.map((link) => {
              const current = !isHash(link.href) && pathname === link.href;
              const className = `whitespace-nowrap text-[13px] font-medium hover:text-cream ${current ? "text-cream" : "text-white"}`;
              return (
                <li key={link.href}>
                  {isHash(link.href) ? (
                    <a href={link.href} className={className}>
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className={className} aria-current={current ? "page" : undefined}>
                      {link.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          <Link
            href={hubNav.ctaHref}
            className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-full bg-cream px-4 text-[13px] font-medium text-void"
          >
            {hubNav.cta}
          </Link>
        </nav>
        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          <Link
            href={hubNav.ctaHref}
            className="inline-flex h-10 items-center whitespace-nowrap rounded-full bg-cream px-3 text-[13px] font-medium text-void sm:px-4"
          >
            {hubNav.cta}
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex h-10 items-center rounded-full border border-white px-3 text-sm font-medium text-white"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((current) => !current)}
          >
            <span className="sr-only">{open ? site.nav.menuClose : site.nav.menuOpen}</span>
            <span aria-hidden="true">{open ? "Cerrar" : "Menú"}</span>
          </button>
        </div>
      </div>
      {open ? (
        <div
          id={panelId}
          ref={panelRef}
          className="fixed inset-x-0 bottom-0 top-16 z-20 overflow-y-auto border-t border-graphite bg-void px-6 py-6 md:top-20 xl:hidden"
        >
          <nav aria-label={hubNav.label}>
            <ul className="flex flex-col">
              {hubNav.links.map((link) => {
                const current = !isHash(link.href) && pathname === link.href;
                const className = `block py-3 text-lg ${current ? "text-cream" : "text-white"}`;
                return (
                  <li key={link.href}>
                    {isHash(link.href) ? (
                      <a href={link.href} className={className} onClick={closeMenu}>
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className={className}
                        aria-current={current ? "page" : undefined}
                        onClick={closeMenu}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
            <Link
              href={hubNav.ctaHref}
              className="mt-3 inline-flex h-11 items-center rounded-full bg-cream px-5 font-medium text-void"
              onClick={closeMenu}
            >
              {hubNav.cta}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

"use client";

import { useEffect, useId, useRef, useState } from "react";

import { site } from "@/content/site";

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
        <a href="#inicio" className="text-base font-medium tracking-wide text-white">
          <span className="md:hidden">{site.nav.mark}</span>
          <span className="hidden md:inline">{site.nav.wordmark}</span>
        </a>
        <nav aria-label={site.nav.wordmark} className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-6">
            {site.nav.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-[15px] font-medium text-white hover:text-cream">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#auditoria"
            className="inline-flex h-10 items-center rounded-full bg-cream px-5 text-[15px] font-medium text-void"
          >
            {site.nav.cta}
          </a>
        </nav>
        <button
          ref={buttonRef}
          type="button"
          className="inline-flex h-11 items-center rounded-full border border-white px-4 text-sm font-medium text-white md:hidden"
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
          className="fixed inset-x-0 bottom-0 top-[4.75rem] z-20 overflow-y-auto border-t border-graphite bg-void px-6 py-6 md:hidden"
        >
          <nav aria-label={site.nav.wordmark}>
            <ul className="flex flex-col">
              {site.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block py-3 text-lg text-white"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#auditoria"
              className="mt-3 inline-flex h-11 items-center rounded-full bg-cream px-5 font-medium text-void"
              onClick={closeMenu}
            >
              {site.form.submit}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

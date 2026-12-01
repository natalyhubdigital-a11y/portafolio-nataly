import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: "void" | "charcoal";
  align?: "start" | "center";
  headingLevel?: "h1" | "h2";
  children?: ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  intro,
  tone = "void",
  align = "start",
  headingLevel = "h2",
  children,
}: SectionProps) {
  const centered = align === "center";
  const Heading = headingLevel;

  return (
    <section id={id} className={`scroll-mt-24 ${tone === "charcoal" ? "bg-charcoal" : "bg-void"}`}>
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <div className={centered ? "mx-auto max-w-[44rem] text-center" : "max-w-[46rem]"}>
          {eyebrow ? (
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-tertiary">{eyebrow}</p>
          ) : null}
          <Heading className="mt-3 text-[clamp(2rem,5vw,3.5rem)] font-light leading-[1.05] tracking-[-0.04em] text-balance text-white">
            {title}
          </Heading>
          {intro ? (
            <p
              className={`mt-5 max-w-[52ch] text-lg leading-relaxed text-secondary ${centered ? "mx-auto" : ""}`}
            >
              {intro}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}

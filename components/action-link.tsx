import Link from "next/link";
import type { ReactNode } from "react";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  tone?: "primary" | "secondary" | "text";
  external?: boolean;
  className?: string;
};

const tones = {
  primary:
    "inline-flex h-12 items-center justify-center rounded-full bg-cream px-6 font-medium text-void motion-safe:transition motion-safe:hover:-translate-y-px",
  secondary:
    "inline-flex h-12 items-center justify-center rounded-full border border-white px-5 font-medium text-white hover:bg-white/10",
  text: "inline-flex min-h-11 items-center text-white underline decoration-graphite underline-offset-4 hover:text-cream hover:decoration-cream",
} as const;

function isHash(href: string) {
  return href.startsWith("#") || href.startsWith("/#");
}

export function ActionLink({ href, children, tone = "primary", external = false, className = "" }: ActionLinkProps) {
  const classNames = `${tones[tone]} ${className}`.trim();

  if (external) {
    return (
      <a href={href} className={classNames} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  if (isHash(href)) {
    return (
      <a href={href} className={classNames}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classNames}>
      {children}
    </Link>
  );
}

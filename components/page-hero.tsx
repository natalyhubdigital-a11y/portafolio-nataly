import { ActionLink } from "@/components/action-link";

export type PageAction = {
  href: string;
  label: string;
  tone: "primary" | "secondary";
  external?: boolean;
};

type PageHeroProps = {
  eyebrow: string;
  titleBefore: string;
  titlePayoff: string;
  subtitle: string;
  actions?: readonly PageAction[];
  note?: string;
};

export function PageHero({ eyebrow, titleBefore, titlePayoff, subtitle, actions = [], note }: PageHeroProps) {
  return (
    <section className="pb-16 pt-32 md:pb-24 md:pt-40">
      <div className="mx-auto max-w-[1200px] px-6">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-tertiary">{eyebrow}</p>
        <h1 className="mt-4 max-w-[14ch] text-[clamp(2.7rem,8vw,6.4rem)] font-light leading-[0.98] tracking-[-0.035em] text-balance text-white">
          {titleBefore} <em className="font-display text-[0.92em] font-medium italic">{titlePayoff}</em>
        </h1>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-secondary md:text-xl">{subtitle}</p>
        {actions.length > 0 ? (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {actions.map((action) => (
              <ActionLink key={action.label} href={action.href} tone={action.tone} external={action.external}>
                {action.label}
              </ActionLink>
            ))}
          </div>
        ) : null}
        {note ? <p className="mt-6 max-w-[46ch] text-xl leading-snug text-white">{note}</p> : null}
      </div>
    </section>
  );
}

import { site } from "@/content/site";

export function Marquee() {
  const names = [...site.marquee, ...site.marquee];

  return (
    <div className="overflow-hidden border-y border-graphite bg-void py-5" aria-hidden="true">
      <div className="marquee-track">
        {names.map((name, index) => (
          <span
            key={`${name}-${index}`}
            data-clone={index >= site.marquee.length ? "true" : "false"}
            className="inline-flex items-center px-6 text-xs font-medium uppercase tracking-[0.14em] text-tertiary"
          >
            {name}
            <span className="ml-6 text-graphite">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

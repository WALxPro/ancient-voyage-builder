import { RETAILERS } from "@/lib/site-data";

export function RetailerMarquee() {
  const items = [...RETAILERS, ...RETAILERS , ...RETAILERS , ...RETAILERS];
  return (
    <section className="relative overflow-hidden border-y border-gold/20 bg-card/40 py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <div className="group flex w-max">
        <div
          className="flex w-max items-center gap-14 pr-14 group-hover:[animation-play-state:paused]"
          style={{ animation: "marquee-x 26s linear infinite" }}
        >
          {items.map((r, i) => (
            <a
              key={`${r.name}-${i}`}
              href={r.url}
              aria-label={`Buy Deliverance on ${r.name}`}
              className="flex shrink-0 items-center gap-3 whitespace-nowrap font-display text-sm uppercase tracking-[0.25em] text-muted-foreground transition-all duration-300 hover:scale-110 hover:text-gold"
            >
              <span className="h-1.5 w-1.5 rotate-45 bg-gold/60" />
              {r.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

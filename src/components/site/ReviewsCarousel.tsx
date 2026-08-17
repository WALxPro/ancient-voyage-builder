import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { REVIEWS } from "@/lib/site-data";
import { Section, SectionTitle } from "./PageShell";

export function ReviewsCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % REVIEWS.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  const r = REVIEWS[i]!;

  return (
    <Section className="border-y border-gold/20 bg-card/40">
      <SectionTitle eyebrow="Endorsements" title="What Readers Say" />
      <div
        className="relative mx-auto min-h-[280px] max-w-3xl text-center"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={i}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="parchment-grain rounded-sm border border-gold/25 bg-background/50 p-8 md:p-12"
          >
            <div className="mb-5 flex justify-center gap-1">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star
                  key={s}
                  size={16}
                  className={s < r.stars ? "fill-gold text-gold" : "text-muted-foreground/40"}
                />
              ))}
            </div>
            <p className="font-script text-xl leading-relaxed text-parchment md:text-2xl">“{r.quote}”</p>
            <footer className="mt-6">
              <p className="font-display text-sm uppercase tracking-[0.2em] text-gold">{r.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">{r.role}</p>
            </footer>
          </motion.blockquote>
        </AnimatePresence>

        <div className="mt-8 flex justify-center gap-3">
          {REVIEWS.map((_, d) => (
            <button
              key={d}
              type="button"
              aria-label={`Show review ${d + 1}`}
              onClick={() => setI(d)}
              className={`h-2 w-2 rotate-45 transition-all ${
                d === i ? "scale-125 bg-gold" : "bg-muted-foreground/40 hover:bg-gold/60"
              }`}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}

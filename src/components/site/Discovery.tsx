import { motion } from "framer-motion";
import { useState } from "react";
import { WORD_PAIRS } from "@/lib/site-data";
import { Section, SectionTitle } from "./PageShell";
import { StaggerGroup, StaggerItem } from "./Reveal";

export function Discovery() {
  return (
    <Section className="overflow-hidden border-y border-gold/20 bg-card/30">
      <SectionTitle eyebrow="The Discovery" title="One Word, Two Worlds" />
      <p className="mx-auto mb-14 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
        Hover or tap a card to watch a Hebrew root cross the ocean and surface again in Lakota and Dakota
        speech. Placeholder comparisons — the book documents each one in full.
      </p>

      <StaggerGroup className="grid gap-6 sm:grid-cols-2">
        {WORD_PAIRS.map((w) => (
          <StaggerItem key={w.translit}>
            <WordCard pair={w} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}

function WordCard({ pair }: { pair: (typeof WORD_PAIRS)[number] }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="group relative h-56 cursor-pointer select-none"
      style={{ perspective: 1200 }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped((v) => !v)}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <Face className="border-gold/30 bg-background/60">
          <p className="font-script text-5xl text-gold-foil" dir="rtl">
            {pair.hebrew}
          </p>
          <p className="mt-4 font-display text-sm uppercase tracking-[0.24em] text-gold">{pair.translit}</p>
          <p className="mt-1 text-sm text-muted-foreground">Hebrew — {pair.meaning}</p>
          <p className="absolute bottom-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60">
            Reveal
          </p>
        </Face>

        <Face
          className="border-teal/50 bg-teal/10"
          style={{ transform: "rotateY(180deg)" }}
        >
          <p className="font-script text-5xl text-parchment">{pair.native}</p>
          <p className="mt-4 font-display text-sm uppercase tracking-[0.24em] text-teal">{pair.nativeLang}</p>
          <p className="mt-1 text-sm text-muted-foreground">{pair.nativeMeaning}</p>
          <p className="absolute bottom-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60">
            Same sense, other shore
          </p>
        </Face>
      </motion.div>
    </div>
  );
}

function Face({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`parchment-grain absolute inset-0 flex flex-col items-center justify-center rounded-sm border p-6 text-center ${className}`}
      style={{ backfaceVisibility: "hidden", ...style }}
    >
      {children}
    </div>
  );
}

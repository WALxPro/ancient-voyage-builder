import { motion } from "framer-motion";
import { useState } from "react";
import { WORD_PAIRS } from "@/lib/site-data";
import { Section, SectionTitle } from "./PageShell";
import { StaggerGroup, StaggerItem } from "./Reveal";

export function Discovery() {
  return (
    <Section className="overflow-hidden border-y border-gold/20 bg-card/30">
      <SectionTitle eyebrow="The Discovery" title="One Word, Two Worlds" />

      <div className="mx-auto mb-16 max-w-3xl">
        <div className="space-y-6 text-base leading-[1.9] text-muted-foreground md:text-lg">
          <p>
            Is linguistic diffusion of ancient Hebrew words westward across the
            great wide ocean to "the isles afar off" possible? Not only is it
            possible, but, from certain linguistic evidence, it is highly
            likely.
          </p>

          <p>
            The most compelling evidence would seem to be the diffusion of the
            Hebrew word{" "}
            <span
              className="font-script text-2xl text-gold-foil"
              dir="rtl"
            >
              אֵל
            </span>{" "}
            ʼêl, ale; H413. This primitive preposition is mostly used in the
            shortened constructive form{" "}
            <span
              className="font-script text-2xl text-gold-foil"
              dir="rtl"
            >
              אֶל
            </span>{" "}
            ʼel, el. This word has many meanings in Hebrew, but six of the
            Hebrew meanings: to, at, on, in, into, and unto are also found in
            the language of the Lakota who speak one of the Siouan dialects.
          </p>

          <p>
            This is the word that I have come to think of as "the persistent
            preposition" and is the word that, to me, proves this thesis of
            linguistic diffusion of the ancient Hebrew language to modern day
            usage by the Lakota people.
          </p>
        </div>
      </div>

      <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {WORD_PAIRS.map((pair, index) => (
          <StaggerItem key={`${pair.translit}-${pair.meaning}-${index}`}>
            <WordCard pair={pair} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}

function WordCard({ pair }: { pair: (typeof WORD_PAIRS)[number] }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      aria-label={`Compare Hebrew ${pair.translit} with Lakota ${pair.native}`}
      className="group relative h-64 w-full cursor-pointer select-none text-left outline-none"
      style={{ perspective: 1200 }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped((value) => !value)}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* Hebrew Side */}
        <Face className="border-gold/30 bg-background/70">
          <span className="mb-5 text-[10px] uppercase tracking-[0.3em] text-gold/60">
            Hebrew
          </span>

          <p
            className="font-script text-6xl leading-none text-gold-foil"
            dir="rtl"
            lang="he"
          >
            {pair.hebrew}
          </p>

          <p className="mt-4 font-display text-sm uppercase tracking-[0.2em] text-gold">
            {pair.translit}
          </p>

          <p className="mt-2 text-base text-muted-foreground">
            {pair.meaning}
          </p>

          <p className="absolute bottom-4 text-[9px] uppercase tracking-[0.3em] text-muted-foreground/50">
            Hover or tap to reveal
          </p>
        </Face>

        {/* Lakota Side */}
        <Face
          className="border-teal/40 bg-teal/10"
          style={{ transform: "rotateY(180deg)" }}
        >
          <span className="mb-5 text-[10px] uppercase tracking-[0.3em] text-teal/70">
            Lakota
          </span>

          <p className="font-script text-6xl leading-none text-parchment">
            {pair.native}
          </p>

          <p className="mt-4 text-base text-muted-foreground">
            {pair.nativeMeaning}
          </p>

          <p className="absolute bottom-4 text-[9px] uppercase tracking-[0.3em] text-muted-foreground/50">
            Same sense · other shore
          </p>
        </Face>
      </motion.div>
    </button>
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
      style={{
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
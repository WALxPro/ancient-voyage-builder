import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PageShell, Section, SectionTitle } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { BuyButton, GhostButton } from "@/components/site/BuyButton";
import { RetailerMarquee } from "@/components/site/RetailerMarquee";
import { BookMockup } from "@/components/site/BookMockup";
import { Discovery } from "@/components/site/Discovery";
import { VoyageMap } from "@/components/site/VoyageMap";
import { ReviewsCarousel } from "@/components/site/ReviewsCarousel";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { CompassRose, CurrentLines, DustMotes } from "@/components/site/Atmosphere";
import { BOOK } from "@/lib/site-data";
import author from "@/assets/author.jpg";
import frontCover from "@/assets/front-cover.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Deliverance: The Pᵉlêyṭâh Principle  David Leroy Goble" },
      {
        name: "description",
        content:
          "Hebrew words hidden in Native American speech and the ships of Tarshish on the Great Circle Oceanic Gyre. Deliverance: The Pᵉlêyṭâh Principle by David Leroy Goble.",
      },
      { property: "og:title", content: "Deliverance: The Pᵉlêyṭâh Principle  David Leroy Goble" },
      {
        property: "og:description",
        content:
          "A three-year westward voyage, an escaped remnant, and a language that crossed an ocean. Available now.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <PageShell>
      <Hero />
      <RetailerMarquee />
      <BookTeaser />
      <AuthorTeaser />
      <Discovery />
      <VoyageMap />
      <ReviewsCarousel />
      <FinalCta />
    </PageShell>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const fade = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28">
      <motion.div style={{ y, opacity: fade }} className="pointer-events-none absolute inset-0">
        <div className="map-lines absolute inset-0 opacity-80" />
        <CurrentLines className="absolute inset-x-0 top-1/4 h-[70%] w-full text-teal" opacity={0.35} />
        <CompassRose className="absolute -right-20 top-1/2 h-[520px] w-[520px] -translate-y-1/2 text-gold/15 [animation:spin-slow_90s_linear_infinite] md:right-[-6rem]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/70" />
      </motion.div>
      <DustMotes count={30} />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 py-20 md:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.7em" }}
            animate={{ opacity: 1, letterSpacing: "0.32em" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[11px] uppercase text-gold"
          >
            {BOOK.author}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-5xl uppercase leading-[0.95] text-gold-foil sm:text-6xl lg:text-8xl"
          >
            Deliverance
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-4 font-script text-2xl text-parchment md:text-3xl"
          >
            {BOOK.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="parchment-grain mt-8 max-w-xl border-l-2 border-gold/50 bg-card/40 py-5 pl-6"
          >
            <p className="font-script text-2xl text-parchment" dir="rtl">
              {BOOK.hebrew}
            </p>
            <p className="mt-2 font-display text-xs uppercase tracking-[0.22em] text-gold">
              {BOOK.translit}  {BOOK.gloss}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{BOOK.blurb}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <BuyButton />
            <GhostButton href="/about-the-book">Explore the Book</GhostButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden md:block"
        >
          <div className="absolute -inset-10 rounded-full bg-gold/10 blur-3xl" />
          <img
            src={frontCover}
            alt="Cover of Deliverance: The Pᵉlêyṭâh Principle by David Leroy Goble"
            className="relative mx-auto w-[320px] rounded-sm shadow-[var(--shadow-deep)] lg:w-[380px]"
          />
        </motion.div>
      </div>
    </section>
  );
}

function BookTeaser() {
  return (
    <Section id="the-book">
      <div className="grid items-center gap-14 md:grid-cols-2">
        <BookMockup />
        <div>
          <Reveal>
            <p className="font-display text-[11px] uppercase tracking-[0.3em] text-gold">About the Book</p>
            <h2 className="mt-3 text-3xl uppercase text-gold-foil md:text-4xl">
              A Language That Crossed an Ocean
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Hebrew words appear diffused throughout Native American place names and speech  most densely
              in the Siouan, Lakota and Dakota tongues. Deliverance follows that thread back to the ships of
              Tarshish and a three-year westward voyage along the currents of Havilah.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-4">
              <BuyButton size="md">Buy on Amazon</BuyButton>
              <Link to="/about-the-book">
                <GhostButton>Read More</GhostButton>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function AuthorTeaser() {
  return (
    <Section className="border-y border-gold/20 bg-card/30">
      <div className="grid items-center gap-14 md:grid-cols-[1fr_1.2fr]">
        <Reveal direction="right">
          <div className="relative mx-auto w-full max-w-sm">
            <motion.div
              className="absolute -inset-3 rounded-sm border border-gold/40"
              initial={{ opacity: 0, rotate: 3, scale: 1.06 }}
              whileInView={{ opacity: 1, rotate: 2, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="absolute -inset-8 rounded-full bg-gold/10 blur-3xl" />

            <img
              src={author}
              alt="Author David Leroy Goble"
              className="relative w-full rounded-sm object-cover shadow-[var(--shadow-deep)]"
              loading="lazy"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="font-display text-[11px] uppercase tracking-[0.3em] text-gold">
              About the Author
            </p>

            <h2 className="mt-3 text-3xl uppercase text-gold-foil md:text-4xl">
              David Leroy Goble
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              My life as an author began after completing my translations of
              the narratives of the Oglala Lakota holy man, George Sword, while
              I was learning the Hebrew language. It was then that I made what
              I came to think of as the discovery of the persistent preposition:
              the Lakota word “el,” used repeatedly by Sword, also appeared as
              a common preposition in Hebrew dating back to the books of Moses.
            </p>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              That discovery led me to explore other connections between Lakota
              and Hebrew, and ultimately to investigate how such linguistic
              parallels might have developed across North America.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-8">
            <Link to="/about-the-author">
              <GhostButton>Meet the Author</GhostButton>
            </Link>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function FinalCta() {
  return (
    <Section className="relative overflow-hidden border-t border-gold/20">
      <DustMotes count={22} />
      <CompassRose className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 text-gold/10 [animation:spin-slow_70s_linear_infinite]" />
      <div className="relative mx-auto max-w-2xl text-center">
        <SectionTitle eyebrow="Set Sail" title="Join the Voyage" />
        <Reveal>
          <p className="text-base leading-relaxed text-muted-foreground">
            Dispatches from the research, new word findings, and news on the next volume. No noise  just the
            log.
          </p>
        </Reveal>
        <Reveal delay={0.12} className="mt-8">
          <NewsletterForm />
        </Reveal>
        <Reveal delay={0.2} className="mt-10">
          <BuyButton />
        </Reveal>
      </div>
    </Section>
  );
}

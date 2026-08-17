import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell, PageHero, Section, SectionTitle } from "@/components/site/PageShell";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/Reveal";
import { BuyButton } from "@/components/site/BuyButton";
import { DustMotes } from "@/components/site/Atmosphere";
import author from "@/assets/author.jpg.asset.json";

export const Route = createFileRoute("/about-the-author")({
  head: () => ({
    meta: [
      { title: "About David Leroy Goble — Author of Deliverance" },
      {
        name: "description",
        content:
          "Meet David Leroy Goble, the researcher behind Deliverance: The Pᵉlêyṭâh Principle — decades of linguistic detective work on Hebrew traces in Siouan language.",
      },
      { property: "og:title", content: "About David Leroy Goble — Author of Deliverance" },
      {
        property: "og:description",
        content: "The research journey behind Deliverance: The Pᵉlêyṭâh Principle.",
      },
    ],
  }),
  component: AboutAuthorPage,
});

const paragraphs = [
  "Placeholder biography — client to supply final copy. David Leroy Goble has spent decades in the quiet company of lexicons, current charts and place-name registers, following a pattern that most researchers step over on their way to somewhere else.",
  "Placeholder biography — his work began with a single word that appeared in two languages separated by an ocean and three thousand years, and refused to be a coincidence. What followed was years of cross-referencing Hebrew roots against Siouan, Lakota and Dakota vocabularies and toponyms.",
  "Placeholder biography — he writes for readers who want to see the evidence themselves: every comparison sourced, every chart credited, every claim laid open to examination. Deliverance is the result of that patience.",
];

const milestones = [
  { year: "Placeholder", label: "First noted the Hebrew–Siouan correspondence" },
  { year: "Placeholder", label: "Field research on regional place names" },
  { year: "Placeholder", label: "Mapping the Great Circle Oceanic Gyre model" },
  { year: "Placeholder", label: "Publication of Deliverance" },
];

function AboutAuthorPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="The Author"
        title="David Leroy Goble"
        tagline="A patient reader of old words, old charts, and the currents that carried them."
      />

      <Section>
        <div className="grid items-center gap-14 md:grid-cols-2">
          <Reveal direction="right">
            <div className="relative mx-auto w-full max-w-md">
              <motion.div
                className="absolute -inset-4 rounded-sm border border-gold/40"
                initial={{ opacity: 0, scale: 1.08, rotate: -1.5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -1.5 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="absolute -inset-8 rounded-full bg-gold/10 blur-3xl" />
              <img
                src={author.url}
                alt="Portrait of author David Leroy Goble outdoors among evergreens"
                className="relative w-full rounded-sm object-cover shadow-[var(--shadow-deep)]"
                loading="lazy"
              />
            </div>
          </Reveal>

          <StaggerGroup className="space-y-5">
            {paragraphs.map((p) => (
              <StaggerItem key={p.slice(0, 24)}>
                <p className="text-base leading-relaxed text-muted-foreground">{p}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Section>

      <Section className="border-y border-gold/20 bg-card/40">
        <div className="relative overflow-hidden">
          <DustMotes count={14} />
          <Reveal>
            <blockquote className="relative mx-auto max-w-3xl text-center">
              <p className="font-script text-2xl leading-relaxed text-parchment md:text-4xl">
                “Placeholder pull-quote — I did not set out to prove anything. I set out to explain a word
                that had no business being where I found it.”
              </p>
              <footer className="mt-6 font-display text-xs uppercase tracking-[0.3em] text-gold">
                Why I Wrote This Book
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionTitle eyebrow="The Research Journey" title="A Timeline" />
        <StaggerGroup className="grid gap-6 md:grid-cols-4">
          {milestones.map((m) => (
            <StaggerItem key={m.label}>
              <div className="group h-full rounded-sm border border-gold/25 bg-card/50 p-6 transition-all duration-400 hover:-translate-y-1.5 hover:border-gold hover:shadow-[var(--shadow-gold)]">
                <p className="font-display text-xs uppercase tracking-[0.24em] text-gold">{m.year}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal className="mt-14 text-center" delay={0.1}>
          <BuyButton />
        </Reveal>
      </Section>
    </PageShell>
  );
}

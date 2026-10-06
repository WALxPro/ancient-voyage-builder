import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell, PageHero, Section, SectionTitle } from "@/components/site/PageShell";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/Reveal";
import { BuyButton } from "@/components/site/BuyButton";
import { DustMotes } from "@/components/site/Atmosphere";
import author from "@/assets/author.jpg";

export const Route = createFileRoute("/about-the-author")({
  head: () => ({
    meta: [
      { title: "About David Leroy Goble  Author of Deliverance" },
      {
        name: "description",
        content:
          "Meet David Leroy Goble, the researcher behind Deliverance: The Pᵉlêyṭâh Principle  decades of linguistic detective work on Hebrew traces in Siouan language.",
      },
      { property: "og:title", content: "About David Leroy Goble  Author of Deliverance" },
      {
        property: "og:description",
        content: "The research journey behind Deliverance: The Pᵉlêyṭâh Principle.",
      },
    ],
  }),
  component: AboutAuthorPage,
});

const paragraphs = [
  "This work is dedicated to my dad who taught me one particular saying from the time I was a small child. Over and over again down through the years he would say the same words, and, over the years I learned those words by rote repetition. When I would ask him what they meant, he would say, “Please pass the butter” And then he would smile his enigmatic smile. I knew it did not mean that and we would laugh at the joke. Years later when I was in Rapid City I found a book store that had a Lakota to English dictionary and found his words in it.",

  "Lila (very) washte (good) kola (friend), washte (good) wanich (none). — Clyde Everett Goble (1902 – 1961)",

  "My life as an author began when I had finished my translations of the narratives of the Oglala Lakota holy man, George Sword and was in the process of learning the Hebrew language. It was at this point when I made, to me, the astounding discovery of what I came to think of the persistent preposition. I discovered that this Lakota word “el” that Sword used over and over again in his writings was also a common preposition in the Hebrew language as far back in time as the books of Moses.",

  "This discovery prompted me to look for other words in Lakota that had syllabic matches in Hebrew. The ones that I found are in this book.",

  "The answer as to how this might have happened came to me one day while reading the book of the prophet Ezekiel. Something about chapter twenty-seven and the destruction of the ship of Tarshish got me to thinking about what if those stranded on foreign shores, to survive, made their way inland and settled at the head waters of the Mississippi.",

  "This chapter seemed to provide the perfect scenario to accomplish the diffusion of the Hebrew language on the North American continent. The Tutelo in Virginia and the Santee in South Carolina seem to me to be the logical and likely candidates for this role.",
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

      <Section className="overflow-hidden">
  <div className="grid items-start gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
    <Reveal direction="right">
      <div className="relative mx-auto w-full max-w-md lg:sticky lg:top-24">
        {/* Decorative frame */}
        <motion.div
          className="absolute -inset-4 rounded-sm border border-gold/30"
          initial={{ opacity: 0, scale: 1.06, rotate: -2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -1.5 }}
          viewport={{ once: true }}
          transition={{
            duration: 1.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        {/* Soft glow */}
        <div className="absolute -inset-10 rounded-full bg-gold/10 blur-3xl" />

        {/* Image */}
        <div className="relative overflow-hidden rounded-sm bg-card">
          <img
            src={author}
            alt="Portrait of author David Leroy Goble outdoors among evergreens"
            className="relative aspect-[4/5] w-full object-cover shadow-[var(--shadow-deep)]"
            loading="lazy"
          />

          {/* Subtle image overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        </div>

        {/* Caption */}
        <p className="mt-5 font-display text-[10px] uppercase tracking-[0.28em] text-gold/70">
          David Leroy Goble
        </p>
      </div>
    </Reveal>

    <StaggerGroup className="max-w-2xl space-y-7">
      {paragraphs.map((p, i) => (
        <StaggerItem key={i}>
          <p
            className={`text-[15px] leading-[1.9] text-muted-foreground md:text-base ${
              i === 0
                ? "first-letter:font-display first-letter:text-4xl first-letter:text-gold first-letter:float-left first-letter:mr-1 first-letter:leading-none"
                : ""
            }`}
          >
            {p}
          </p>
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
                “Placeholder pull-quote  I did not set out to prove anything. I set out to explain a word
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

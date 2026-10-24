
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  PageShell,
  PageHero,
  Section,
  SectionTitle,
} from "@/components/site/PageShell";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/site/Reveal";
import { BuyButton } from "@/components/site/BuyButton";
import { DustMotes } from "@/components/site/Atmosphere";
import author from "@/assets/author.jpg";

export const Route = createFileRoute("/about-the-author")({
  head: () => ({
    meta: [
      {
        title: "About David Leroy Goble | Author of Deliverance",
      },
      {
        name: "description",
        content:
          "Meet David Leroy Goble, the author of Deliverance: The Pᵉlêyṭâh Principle, and explore the research behind his proposed linguistic connections between Hebrew and Siouan languages.",
      },
      {
        property: "og:title",
        content: "About David Leroy Goble | Author of Deliverance",
      },
      {
        property: "og:description",
        content:
          "Discover the personal story and research journey behind Deliverance: The Pᵉlêyṭâh Principle.",
      },
    ],
  }),
  component: AboutAuthorPage,
});

const paragraphs = [
  {
    text: "This work is dedicated to my dad who taught me one particular saying from the time I was a small child. Over and over again down through the years he would say the same words, and, over the years I learned those words by rote repetition. When I would ask him what they meant, he would say, “Please pass the butter.” And then he would smile his enigmatic smile. I knew it did not mean that and we would laugh at the joke. Years later when I was in Rapid City I found a book store that had a Lakota to English dictionary and found his words in it.",
    type: "dedication",
  },
  {
    text: "Lila (very) washte (good) kola (friend), washte (good) wanich (none).",
    type: "saying",
  },
  {
    text: "— Clyde Everett Goble (1902–1961)",
    type: "attribution",
  },
  {
    text: "My life as an author began when I had finished my translations of the narratives of the Oglala Lakota holy man, George Sword and was in the process of learning the Hebrew language. It was at this point when I made, to me, the astounding discovery of what I came to think of the persistent preposition. I discovered that this Lakota word “el” that Sword used over and over again in his writings was also a common preposition in the Hebrew language as far back in time as the books of Moses.",
    type: "body",
  },
  {
    text: "This discovery prompted me to look for other words in Lakota that had syllabic matches in Hebrew. The ones that I found are in this book.",
    type: "body",
  },
  {
    text: "The answer as to how this might have happened came to me one day while reading the book of the prophet Ezekiel. Something about chapter twenty-seven and the destruction of the ship of Tarshish got me to thinking about what if those stranded on foreign shores, to survive, made their way inland and settled at the head waters of the Mississippi.",
    type: "body",
  },
  {
    text: "This chapter seemed to provide the perfect scenario to accomplish the diffusion of the Hebrew language on the North American continent. The Tutelo in Virginia and the Santee in South Carolina seem to me to be the logical and likely candidates for this role.",
    type: "body",
  },
];

const researchAreas = [
  {
    eyebrow: "Discovery",
    title: "Lakota and Hebrew",
    description:
      "The author's research began with translations of George Sword's narratives and the discovery of a recurring Lakota preposition.",
  },
  {
    eyebrow: "Investigation",
    title: "Linguistic Comparisons",
    description:
      "Goble explored syllabic similarities between Hebrew and the languages of various Siouan peoples.",
  },
  {
    eyebrow: "Hypothesis",
    title: "A Proposed Connection",
    description:
      "The book proposes a historical scenario involving the diffusion of Hebrew linguistic elements into North America.",
  },
];

function AboutAuthorPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="The Author"
        title="David Leroy Goble"
        tagline="A patient reader of old words, old charts, and the currents that carried them."
      />

      {/* Author biography */}
      <Section className="overflow-hidden">
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          {/* Author portrait */}
          <Reveal direction="right">
            <div className="relative mx-auto w-full max-w-md lg:sticky lg:top-24">
              <motion.div
                className="absolute -inset-4 rounded-sm border border-gold/30"
                initial={{
                  opacity: 0,
                  scale: 1.06,
                  rotate: -2,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  rotate: -1.5,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              <div className="absolute -inset-10 rounded-full bg-gold/10 blur-3xl" />

              <div className="relative overflow-hidden rounded-sm bg-card">
                <img
                  src={author}
                  alt="Portrait of author David Leroy Goble outdoors among evergreens"
                  className="relative aspect-[4/5] w-full object-cover shadow-[var(--shadow-deep)]"
                  loading="lazy"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>

              <p className="mt-5 font-display text-[10px] uppercase tracking-[0.28em] text-gold/70">
                David Leroy Goble
              </p>
            </div>
          </Reveal>

          {/* Biography content */}
          <StaggerGroup className="max-w-2xl space-y-7">
            {paragraphs.map((paragraph, index) => {
              if (paragraph.type === "saying") {
                return (
                  <StaggerItem key={paragraph.type}>
                    <div className="border-l-2 border-gold/50 py-2 pl-5">
                      <p className="font-display text-lg italic leading-relaxed text-parchment md:text-xl">
                        {paragraph.text}
                      </p>
                    </div>
                  </StaggerItem>
                );
              }

              if (paragraph.type === "attribution") {
                return (
                  <StaggerItem key={paragraph.type}>
                    <p className="text-xs uppercase tracking-[0.2em] text-gold/80">
                      {paragraph.text}
                    </p>
                  </StaggerItem>
                );
              }

              return (
                <StaggerItem key={`${paragraph.type}-${index}`}>
                  <p
                    className={`text-[15px] leading-[1.9] text-muted-foreground md:text-base ${
                      index === 0
                        ? "first-letter:float-left first-letter:mr-1 first-letter:font-display first-letter:text-4xl first-letter:leading-none first-letter:text-gold"
                        : ""
                    }`}
                  >
                    {paragraph.text}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </Section>

      {/* Featured quotation from the book */}
      <Section className="border-y border-gold/20 bg-card/40">
        <div className="relative overflow-hidden">
          <DustMotes count={14} />

          <Reveal>
            <blockquote className="relative mx-auto max-w-4xl px-2">
              <div className="mb-7 text-center">
                <span className="font-display text-xs uppercase tracking-[0.3em] text-gold">
                  From the Book
                </span>

                <div className="mx-auto mt-4 h-px w-16 bg-gold/50" />
              </div>

              <p className="text-base leading-[2] text-parchment/90 md:text-lg">
                “This is the story of the linguistic diffusion of the Hebrew
                word – אֵל ʼêl – a word I have come to call "the persistent
                preposition" because of its persistence in the languages of
                seemingly disparate peoples. When words in the languages of
                the Old Testament, Hebrew and Aramaic, are examined in
                parallel with words in the various dialects of the Siouan
                peoples, comparisons of these words indicate that there are
                a significant number from these languages that are syllabic
                matches and a significant number of those that are syllabic
                matches have similar or, in one case, identical meanings.
                The most significant match is the Hebrew preposition אֵל ʼêl,
                H413. This primitive preposition is mostly used in the
                shortened constructive form אֶל ʼel, el, meaning, in part,
                to, at, in, on, into, and unto. The Lakota preposition “el”
                has these same meanings to, at, in, on, into, and unto, and
                is used extensively in the narratives of the Lakota holy
                man, George Sword. To my mind, the very existence of this
                persistent Hebrew preposition in the language of the Lakota
                people is proof of the thesis of linguistic diffusion.”
              </p>

              <footer className="mt-8 text-center">
                <p className="font-display text-xs uppercase tracking-[0.25em] text-gold">
                  David Leroy Goble
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Deliverance: The Pᵉlêyṭâh Principle
                </p>
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </Section>

      {/* Research overview */}
      {/* <Section>
        <SectionTitle
          eyebrow="The Research Journey"
          title="The Persistent Preposition"
        />

        <StaggerGroup className="grid gap-6 md:grid-cols-3">
          {researchAreas.map((area) => (
            <StaggerItem key={area.title}>
              <div className="group h-full rounded-sm border border-gold/25 bg-card/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[var(--shadow-gold)]">
                <p className="font-display text-xs uppercase tracking-[0.24em] text-gold">
                  {area.eyebrow}
                </p>

                <h3 className="mt-4 font-display text-xl text-parchment">
                  {area.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal className="mt-14 text-center" delay={0.1}>
          <BuyButton />
        </Reveal>
      </Section> */}
    </PageShell>
  );
}

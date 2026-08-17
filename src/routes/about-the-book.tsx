import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section, SectionTitle } from "@/components/site/PageShell";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/Reveal";
import { BuyButton } from "@/components/site/BuyButton";
import { ReviewsCarousel } from "@/components/site/ReviewsCarousel";
import { BOOK, RETAILERS } from "@/lib/site-data";
import { Compass, Languages, Ship, ScrollText, Waves, BookOpen } from "lucide-react";
import cover from "@/assets/front-cover.jpg.asset.json";

export const Route = createFileRoute("/about-the-book")({
  head: () => ({
    meta: [
      { title: "About the Book — Deliverance: The Pᵉlêyṭâh Principle" },
      {
        name: "description",
        content:
          "Synopsis, themes and retailer links for Deliverance: The Pᵉlêyṭâh Principle — Hebrew traces in Siouan language and the ships of Tarshish on the Great Circle Oceanic Gyre.",
      },
      { property: "og:title", content: "About the Book — Deliverance: The Pᵉlêyṭâh Principle" },
      {
        property: "og:description",
        content: "The premise, themes and evidence behind Deliverance by David Leroy Goble.",
      },
    ],
  }),
  component: AboutBookPage,
});

const themes = [
  { Icon: Languages, title: "Linguistic Diffusion", body: "Placeholder — how Hebrew roots surface in Siouan, Lakota and Dakota vocabulary and place names." },
  { Icon: Ship, title: "Ships of Tarshish", body: "Placeholder — the Phoenician long-haul fleet, its cargo, crews and three-year voyage cycle." },
  { Icon: Waves, title: "The Oceanic Gyre", body: "Placeholder — Havilah as a circuit of currents rather than a fixed shore, and what that makes possible." },
  { Icon: ScrollText, title: "Biblical Cross-References", body: "Placeholder — Ezekiel, Isaiah and the lament for Tyre read alongside the geographic record." },
  { Icon: Compass, title: "Navigation & Charts", body: "Placeholder — how ancient mariners could hold a westward course and return home again." },
  { Icon: BookOpen, title: "The Remnant", body: "Placeholder — pᵉlêyṭâh, the escaped remnant, and what a scattered people carries with them." },
];

function AboutBookPage() {
  return (
    <PageShell>
      <PageHero eyebrow="The Book" title="Deliverance" tagline={BOOK.subtitle}>
        <Reveal className="mt-12" delay={0.2}>
          <img
            src={cover.url}
            alt="Front cover of Deliverance: The Pᵉlêyṭâh Principle"
            className="mx-auto w-[240px] rounded-sm shadow-[var(--shadow-deep)] md:w-[320px]"
          />
        </Reveal>
      </PageHero>

      <Section>
        <div className="grid gap-14 md:grid-cols-[1.35fr_1fr]">
          <StaggerGroup className="space-y-5">
            <StaggerItem>
              <SectionTitle eyebrow="Synopsis" title="What This Book Argues" />
            </StaggerItem>
            {[
              "Placeholder synopsis — client to supply final book description. Deliverance follows a single stubborn observation: that Hebrew words appear diffused throughout Native American place names and speech, most densely in the Siouan family.",
              "Placeholder synopsis — from that observation the book builds a navigational model. The ships of Tarshish, sailing the currents of Havilah — the Great Circle Oceanic Gyre — could make a three-year round trip westward to the isles afar off and return with the trade winds.",
              "Placeholder synopsis — the result is part lexicon, part sea chart, part lament: an argument that a remnant escaped, sailed, landed, and left its language behind in the names of rivers and hills.",
            ].map((p) => (
              <StaggerItem key={p.slice(0, 20)}>
                <p className="text-base leading-relaxed text-muted-foreground">{p}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal direction="left">
            <div className="parchment-grain sticky top-28 rounded-sm border border-gold/30 bg-card/60 p-8 text-center">
              <p className="font-script text-3xl text-parchment" dir="rtl">
                {BOOK.hebrew}
              </p>
              <p className="mt-3 font-display text-sm uppercase tracking-[0.2em] text-gold">{BOOK.translit}</p>
              <p className="mt-1 text-sm italic text-muted-foreground">{BOOK.gloss}</p>
              <div className="hairline-rule my-6" />
              <p className="text-sm leading-relaxed text-muted-foreground">{BOOK.blurb}</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="border-y border-gold/20 bg-card/40">
        <SectionTitle eyebrow="Inside the Book" title="Key Themes" />
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {themes.map(({ Icon, title, body }) => (
            <StaggerItem key={title}>
              <div className="group h-full rounded-sm border border-gold/25 bg-background/50 p-7 transition-all duration-400 hover:-translate-y-1.5 hover:border-gold hover:shadow-[var(--shadow-gold)]">
                <Icon className="text-gold transition-transform duration-400 group-hover:scale-110" size={26} />
                <h3 className="mt-4 text-lg uppercase tracking-[0.1em] text-parchment">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section>
        <SectionTitle eyebrow="Available Now" title="Choose Your Store" />
        <StaggerGroup className="flex flex-wrap justify-center gap-4">
          {RETAILERS.map((r) => (
            <StaggerItem key={r.name}>
              <a
                href={r.url}
                className="group relative inline-flex items-center gap-2 rounded-sm border border-gold/40 px-6 py-3 font-display text-xs uppercase tracking-[0.18em] text-parchment transition-all hover:scale-105 hover:border-gold hover:bg-gold/10"
              >
                {r.name}
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <Reveal className="mt-10 text-center" delay={0.15}>
          <BuyButton />
        </Reveal>
      </Section>

      <ReviewsCarousel />
    </PageShell>
  );
}

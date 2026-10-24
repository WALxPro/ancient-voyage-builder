import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { BuyButton } from "@/components/site/BuyButton";
import { FAQS } from "@/lib/site-data";

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: "FAQs  Deliverance: The Pᵉlêyṭâh Principle" },
      {
        name: "description",
        content:
          "Answers about Deliverance by David Leroy Goble: the Pᵉlêyṭâh Principle, sources, formats, where to buy, and author appearances.",
      },
      { property: "og:title", content: "FAQs  Deliverance: The Pᵉlêyṭâh Principle" },
      {
        property: "og:description",
        content: "Common questions about the book and where to buy it.",
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <PageShell>
      <PageHero
        eyebrow="Questions"
        title="FAQs"
        tagline="Find answers to common questions about the Pᵉlêyṭâh Principle, the research behind Deliverance, available formats, and how to contact the author."
      />

      <Section>
        <div className="mx-auto max-w-3xl space-y-4">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div
                  className={`rounded-sm border bg-card/50 transition-colors ${
                    isOpen ? "border-gold" : "border-gold/25 hover:border-gold/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-5 text-left"
                  >
                    <span className="min-w-0 font-display text-base uppercase tracking-[0.06em] text-parchment">
                      {f.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="shrink-0 text-gold"
                    >
                      <Plus size={20} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16 text-center" delay={0.1}>
          <p className="mb-6 font-script text-2xl text-parchment/85">
            Still curious? Start with the book.
          </p>
          <BuyButton />
        </Reveal>
      </Section>
    </PageShell>
  );
}

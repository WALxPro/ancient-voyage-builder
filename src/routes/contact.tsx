import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Mail, Clock, Send, Check } from "lucide-react";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { DustMotes } from "@/components/site/Atmosphere";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact  Deliverance by David Leroy Goble" },
      {
        name: "description",
        content:
          "Get in touch with author David Leroy Goble about Deliverance: The Pᵉlêyṭâh Principle  interviews, speaking, research questions and reader mail.",
      },
      { property: "og:title", content: "Contact  Deliverance by David Leroy Goble" },
      {
        property: "og:description",
        content: "Reach the author of Deliverance: The Pᵉlêyṭâh Principle.",
      },
    ],
  }),
  component: ContactPage,
});

const fields = [
  { name: "name", label: "Name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "subject", label: "Subject", type: "text" },
] as const;

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <PageShell>
      <PageHero
        eyebrow="Correspondence"
        title="Contact"
        tagline="Questions, invitations, corrections, or a word you think belongs in the next edition."
      />

      <Section>
        <div className="grid gap-14 md:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="relative overflow-hidden rounded-sm border border-gold/25 bg-card/50 p-8 md:p-10">
              <DustMotes count={10} />
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative flex min-h-[380px] flex-col items-center justify-center text-center"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 220, damping: 14 }}
                      className="grid h-20 w-20 place-items-center rounded-full border-2 border-gold text-gold"
                    >
                      <Check size={34} />
                    </motion.div>
                    <h2 className="mt-6 text-2xl uppercase text-gold-foil">Message Away</h2>
                    <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                      Your note is on the current. Expect a reply within a few days.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-6 font-display text-xs uppercase tracking-[0.2em] text-gold underline-offset-4 hover:underline"
                    >
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      // Placeholder: wire to the client's form handler / inbox.
                      setSent(true);
                    }}
                    className="relative space-y-5"
                  >
                    {fields.map((f) => (
                      <div key={f.name}>
                        <label
                          htmlFor={f.name}
                          className="mb-2 block font-display text-[11px] uppercase tracking-[0.24em] text-gold"
                        >
                          {f.label}
                        </label>
                        <input
                          id={f.name}
                          name={f.name}
                          type={f.type}
                          required
                          className="w-full rounded-sm border border-gold/25 bg-background/60 px-4 py-3 text-sm text-parchment outline-none transition-all placeholder:text-muted-foreground/50 focus:border-gold focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--gold)_18%,transparent)]"
                        />
                      </div>
                    ))}
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block font-display text-[11px] uppercase tracking-[0.24em] text-gold"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        className="w-full rounded-sm border border-gold/25 bg-background/60 px-4 py-3 text-sm text-parchment outline-none transition-all focus:border-gold focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--gold)_18%,transparent)]"
                      />
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="glow-cta inline-flex items-center gap-3 rounded-sm px-8 py-4 font-display text-xs uppercase tracking-[0.2em] text-primary-foreground"
                      style={{ background: "var(--gradient-gold)" }}
                    >
                      <Send size={15} /> Send Message
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <div className="space-y-8">
              <div className="rounded-sm border border-gold/25 bg-card/40 p-7">
                <Mail className="text-gold" size={22} />
                <h3 className="mt-3 text-lg uppercase tracking-[0.1em] text-parchment">
                  Direct Email
                </h3>
                <a
                  href="mailto:thepersistentpreposition@outlook.com"
                  className="mt-2 block break-all text-sm text-teal hover:underline"
                >
                  thepersistentpreposition@outlook.com
                </a>
              </div>

              <div className="rounded-sm border border-gold/25 bg-card/40 p-7">
                <Clock className="text-gold" size={22} />
                <h3 className="mt-3 text-lg uppercase tracking-[0.1em] text-parchment">
                  Response Time
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Most messages are answered within three to five days. Research questions with
                  citations attached tend to receive the most detailed replies.
                </p>
              </div>
              <div className="rounded-sm border border-gold/25 bg-card/40 p-7">
                <h3 className="text-lg uppercase tracking-[0.1em] text-parchment">Elsewhere</h3>
                <div className="mt-3 flex flex-wrap gap-3 text-sm">
                  <a
                    href="https://www.facebook.com/people/The-Persistent-Preposition/61595322874462/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground transition-colors hover:text-gold"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </PageShell>
  );
}

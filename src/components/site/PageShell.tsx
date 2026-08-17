import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <Header />
      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  tagline,
  children,
}: {
  eyebrow?: string;
  title: string;
  tagline?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-gold/20 px-6 pb-16 pt-36 md:pb-24 md:pt-44">
      <div className="map-lines pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-4xl text-center">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.6em" }}
            animate={{ opacity: 1, letterSpacing: "0.3em" }}
            transition={{ duration: 1 }}
            className="font-display text-[11px] uppercase text-gold"
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 text-4xl uppercase text-gold-foil md:text-6xl"
        >
          {title}
        </motion.h1>
        {tagline && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="mx-auto mt-5 max-w-2xl font-script text-xl text-parchment/85 md:text-2xl"
          >
            {tagline}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`relative px-6 py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className="mb-12 text-center">
      {eyebrow && (
        <p className="font-display text-[11px] uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
      )}
      <h2 className="mt-3 text-3xl uppercase text-gold-foil md:text-4xl">{title}</h2>
      <div className="hairline-rule mx-auto mt-5 w-40" />
    </div>
  );
}

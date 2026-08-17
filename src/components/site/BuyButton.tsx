import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { AMAZON_URL } from "@/lib/site-data";

export function BuyButton({
  children = "Buy Now on Amazon",
  href = AMAZON_URL,
  size = "lg",
}: {
  children?: ReactNode;
  href?: string;
  size?: "lg" | "md";
}) {
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      className={`glow-cta relative inline-flex items-center gap-3 rounded-sm font-display uppercase tracking-[0.18em] text-primary-foreground ${
        size === "lg" ? "px-8 py-4 text-sm md:text-base" : "px-6 py-3 text-xs"
      }`}
      style={{ background: "var(--gradient-gold)" }}
    >
      <span>{children}</span>
      <span aria-hidden="true">→</span>
    </motion.a>
  );
}

export function GhostButton({
  children,
  href,
  onClick,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
}) {
  const cls =
    "group relative inline-flex items-center gap-2 rounded-sm border border-gold/40 px-6 py-3 font-display text-xs uppercase tracking-[0.18em] text-parchment transition-colors hover:border-gold hover:bg-gold/10";
  const inner = (
    <>
      <span>{children}</span>
      <span className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-gold transition-all duration-500 group-hover:w-4/5" />
    </>
  );
  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick}>
      {inner}
    </button>
  );
}

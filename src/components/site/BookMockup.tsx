import { motion } from "framer-motion";
import frontCover from "@/assets/front-cover.jpg.asset.json";

export function BookMockup({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`relative ${className}`}
      style={{ perspective: 1400 }}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="relative mx-auto w-[240px] md:w-[300px]"
        style={{ transformStyle: "preserve-3d", animation: "float-book 7s ease-in-out infinite" }}
      >
        <img
          src={frontCover.url}
          alt="Front cover of Deliverance: The Pᵉlêyṭâh Principle by David Leroy Goble"
          className="w-full rounded-[2px] shadow-[var(--shadow-deep)]"
        />
        {/* spine edge */}
        <div className="absolute inset-y-0 -left-3 w-3 rounded-l-[2px] bg-gradient-to-r from-ink to-sepia/60" />
        {/* foil sheen */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-gold/15 to-transparent" />
      </div>
      <div className="mx-auto mt-6 h-6 w-2/3 rounded-[50%] bg-black/60 blur-xl" />
    </motion.div>
  );
}

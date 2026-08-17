import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // Placeholder: wire to the client's mailing-list provider.
        setDone(true);
        setEmail("");
      }}
      className={`flex w-full gap-2 ${compact ? "flex-col" : "flex-col sm:flex-row"}`}
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        aria-label="Email address"
        className="w-full rounded-sm border border-gold/30 bg-background/60 px-4 py-3 text-sm text-parchment outline-none transition-all placeholder:text-muted-foreground/60 focus:border-gold focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--gold)_18%,transparent)]"
      />
      <motion.button
        type="submit"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="shrink-0 rounded-sm px-6 py-3 font-display text-xs uppercase tracking-[0.18em] text-primary-foreground"
        style={{ background: "var(--gradient-gold)" }}
      >
        Subscribe
      </motion.button>
      <AnimatePresence>
        {done && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-xs text-teal"
          >
            Aboard. Watch your inbox.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Section, SectionTitle } from "./PageShell";
import { CompassRose } from "./Atmosphere";
import currentMap from "@/assets/atlantic-currents.jpg.asset.json";

const STAGES = [
  { label: "Tyre", note: "Year 0 — the fleet sails" },
  { label: "The Canary Current", note: "Year 1 — carried south and west" },
  { label: "The Isles Afar Off", note: "Year 2 — landfall and trade" },
  { label: "Return on the Drift", note: "Year 3 — home on the northern gyre" },
];

export function VoyageMap() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.35"] });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const mapY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const mapScale = useTransform(scrollYProgress, [0, 1], [1.12, 1.02]);

  return (
    <Section className="overflow-hidden">
      <SectionTitle eyebrow="The Voyage" title="Havilah — The Great Circle Oceanic Gyre" />
      <div ref={ref} className="relative mx-auto max-w-5xl">
        <div className="parchment-grain relative overflow-hidden rounded-sm border border-gold/30 bg-gradient-to-br from-sepia/25 via-card/60 to-background p-4 md:p-8">
          {/* antique current chart backdrop */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{
              maskImage: "radial-gradient(120% 100% at 50% 50%, black 35%, transparent 82%)",
              WebkitMaskImage: "radial-gradient(120% 100% at 50% 50%, black 35%, transparent 82%)",
            }}
            aria-hidden="true"
          >
            <motion.img
              src={currentMap.url}
              alt=""
              loading="lazy"
              style={{ y: mapY, scale: mapScale }}
              className="h-full w-full object-cover opacity-[0.22] mix-blend-luminosity [filter:sepia(1)_saturate(1.6)_hue-rotate(-12deg)_contrast(1.05)]"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-background/70 via-background/25 to-background/85" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_30%,var(--background)_92%)]" />
          </div>
          <CompassRose className="pointer-events-none absolute right-6 top-6 h-24 w-24 text-gold/50 md:h-32 md:w-32" />
          <svg viewBox="0 0 800 440" className="relative w-full" role="img" aria-label="Animated map of the three-year gyre voyage">
            {/* current bands */}
            {[0, 1, 2, 3, 4].map((i) => (
              <ellipse
                key={i}
                cx="400"
                cy="220"
                rx={130 + i * 55}
                ry={70 + i * 32}
                fill="none"
                stroke="var(--gold)"
                strokeOpacity={0.16}
                strokeWidth="1"
              />
            ))}
            <text
              x="400"
              y="216"
              textAnchor="middle"
              className="font-display"
              fill="var(--parchment)"
              fontSize="20"
            >
              Havilah
            </text>
            <text x="400" y="238" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11">
              The Great Circle Oceanic Gyre
            </text>

            {/* the route */}
            <motion.ellipse
              cx="400"
              cy="220"
              rx="290"
              ry="150"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="2.5"
              strokeDasharray="7 9"
              style={{ pathLength: draw }}
            />

            {/* ports */}
            {[
              { x: 690, y: 220 },
              { x: 400, y: 370 },
              { x: 110, y: 220 },
              { x: 400, y: 70 },
            ].map((p, i) => (
              <motion.g
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35 + i * 0.35, type: "spring", stiffness: 200, damping: 14 }}
                style={{ transformOrigin: `${p.x}px ${p.y}px` }}
              >
                <circle cx={p.x} cy={p.y} r="7" fill="var(--gold)" />
                <circle cx={p.x} cy={p.y} r="14" fill="none" stroke="var(--gold)" strokeOpacity="0.5" />
              </motion.g>
            ))}

            {/* the ship */}
            <motion.circle
              r="6"
              fill="var(--teal)"
              stroke="var(--parchment)"
              strokeWidth="1.5"
              animate={{
                cx: [690, 400, 110, 400, 690],
                cy: [220, 370, 220, 70, 220],
              }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-sm border-l-2 border-gold/60 bg-card/40 px-5 py-4"
            >
              <p className="font-display text-sm uppercase tracking-[0.16em] text-parchment">{s.label}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

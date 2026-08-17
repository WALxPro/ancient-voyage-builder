import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

export function CompassRose({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <g stroke="currentColor" fill="none" strokeWidth="1">
        <circle cx="100" cy="100" r="92" opacity="0.5" />
        <circle cx="100" cy="100" r="72" opacity="0.35" />
        <circle cx="100" cy="100" r="30" opacity="0.6" />
        {Array.from({ length: 32 }).map((_, i) => {
          const a = (i * Math.PI * 2) / 32;
          const r1 = i % 4 === 0 ? 66 : 80;
          const r = (v: number) => Math.round(v * 100) / 100;
          return (
            <line
              key={i}
              x1={r(100 + Math.cos(a) * r1)}
              y1={r(100 + Math.sin(a) * r1)}
              x2={r(100 + Math.cos(a) * 92)}
              y2={r(100 + Math.sin(a) * 92)}
              opacity={i % 4 === 0 ? 0.8 : 0.35}
            />
          );
        })}
      </g>
      <g fill="currentColor" opacity="0.85">
        <polygon points="100,12 110,100 100,88 90,100" />
        <polygon points="100,188 110,100 100,112 90,100" opacity="0.6" />
        <polygon points="12,100 100,110 88,100 100,90" opacity="0.6" />
        <polygon points="188,100 100,110 112,100 100,90" opacity="0.6" />
      </g>
    </svg>
  );
}

export function CurrentLines({ className = "", opacity = 0.3 }: { className?: string; opacity?: number }) {
  return (
    <svg
      viewBox="0 0 1200 400"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      style={{ opacity }}
    >
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 40 + i * 40;
        return (
          <motion.path
            key={i}
            d={`M-200 ${y} C 100 ${y - 34}, 300 ${y + 40}, 600 ${y} S 1100 ${y - 38}, 1400 ${y}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={i % 3 === 0 ? 1.4 : 0.8}
            strokeDasharray="10 14"
            animate={{ strokeDashoffset: [0, -240] }}
            transition={{ duration: 14 + i * 2, repeat: Infinity, ease: "linear" }}
          />
        );
      })}
    </svg>
  );
}

export function DustMotes({ count = 26 }: { count?: number }) {
  const isMobile = useIsMobile();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const n = isMobile ? Math.round(count / 3) : count;
  if (!mounted) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: n }).map((_, i) => {
        const size = 1 + ((i * 7) % 4);
        const left = (i * 37) % 100;
        const top = (i * 53) % 100;
        return (
          <motion.span
            key={i}
            className="absolute rounded-full bg-gold"
            style={{ width: size, height: size, left: `${left}%`, top: `${top}%`, opacity: 0.25 }}
            animate={{ y: [0, -28 - (i % 5) * 10, 0], opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 9 + (i % 7), repeat: Infinity, ease: "easeInOut", delay: i * 0.35 }}
          />
        );
      })}
    </div>
  );
}

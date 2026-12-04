'use client';

import { motion } from 'framer-motion';
import { KelvyntLogo } from '@/components/brand/KelvyntLogo';

const BARS = [
  { h: '38%', delay: 0 },
  { h: '56%', delay: 0.08 },
  { h: '48%', delay: 0.16 },
  { h: '72%', delay: 0.24 },
  { h: '84%', delay: 0.32 },
  { h: '96%', delay: 0.4 },
];

export function HeroOrbitalVisual() {
  return (
    <div className="relative flex min-h-[380px] items-center justify-center lg:min-h-[440px]">
      {/* Diagonal Citrine-to-Teal Ribbon Streaks (Bottom-Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -right-8 h-64 w-64 overflow-hidden opacity-80"
      >
        <div className="h-3 w-72 -rotate-45 rounded-full bg-gradient-to-r from-brand-citrine via-brand-teal to-transparent blur-[1px]" />
        <div className="mt-6 h-2 w-64 -rotate-45 rounded-full bg-gradient-to-r from-brand-citrine/60 via-brand-teal/60 to-transparent" />
      </div>

      {/* Concentric Rotating Orbital Rings */}
      <div className="relative flex h-72 w-72 items-center justify-center sm:h-[340px] sm:w-[340px]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-brand-dark-border"
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-brand-citrine shadow-glow-citrine" />
        </motion.div>

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-7 rounded-full border border-dashed border-brand-teal/30"
        >
          <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-brand-teal" />
        </motion.div>

        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-brand-dark-border bg-brand-charcoal/95 shadow-glow-teal">
          <KelvyntLogo variant="monogram" className="h-11 w-11" />
        </div>

        {/* Top-right floating card: TECH SOLUTIONS */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-2 -top-3 w-52 rounded-xl border border-brand-dark-border bg-brand-charcoal/95 p-4 shadow-2xl backdrop-blur-md sm:-right-8"
        >
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-brand-slate">
            Tech Solutions
          </p>
          <p className="mt-1 text-xs font-semibold text-white">Build for scale</p>
          <div className="mt-3 flex h-11 items-end gap-1.5">
            {BARS.map((bar, i) => (
              <motion.span
                key={i}
                initial={{ height: '20%' }}
                animate={{ height: bar.h }}
                transition={{
                  duration: 0.7,
                  delay: bar.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex-1 rounded-sm bg-gradient-to-t from-brand-citrine to-brand-teal"
              />
            ))}
          </div>
          <p className="mt-2.5 text-[9px] text-brand-slate">Systems · Products · Growth</p>
        </motion.div>

        {/* Bottom-left floating card: CAREER PATH */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-4 -left-2 w-56 rounded-xl border border-brand-dark-border bg-brand-charcoal/95 p-4 shadow-2xl backdrop-blur-md sm:-left-8"
        >
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-brand-slate">
            Career Path
          </p>
          <p className="mt-1 text-xs font-semibold text-white">Skills in motion</p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-brand-citrine/60 font-mono text-[10px] text-brand-citrine">
              01
            </span>
            <span className="h-px flex-1 bg-brand-dark-border" />
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-brand-teal/60 font-mono text-[10px] text-brand-teal">
              02
            </span>
            <span className="h-px flex-1 bg-brand-dark-border" />
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-brand-citrine/60 font-mono text-[10px] text-brand-citrine">
              03
            </span>
          </div>
          <p className="mt-2.5 text-[9px] text-brand-slate">Learn · Build · Present</p>
        </motion.div>
      </div>

      <span className="absolute bottom-2 right-2 font-mono text-[9px] uppercase tracking-[0.2em] text-brand-slate">
        System / Active
      </span>
    </div>
  );
}

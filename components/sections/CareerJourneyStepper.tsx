'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { ProgramStageSpec } from '@/types';

export function CareerJourneyStepper({ stages }: { stages: ProgramStageSpec[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = stages[activeIndex] || stages[0];
  const progressPercent = ((activeIndex + 1) / stages.length) * 100;

  return (
    <div className="rounded-3xl border border-brand-border bg-white p-6 shadow-card sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-brand-border pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-teal-deep">
            Interactive 7-Stage Learning Journey
          </p>
          <h3 className="mt-1 text-xl font-extrabold text-brand-charcoal">
            From Career Orientation to Next-Step Roadmap
          </h3>
        </div>
        <span className="rounded-full bg-brand-cloud px-3.5 py-1.5 font-mono text-xs font-bold text-brand-charcoal">
          Stage {activeStage.step} / 0{stages.length}
        </span>
      </div>

      {/* Animated Progress Bar (SRS §10: Progress / journey animation) */}
      <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-brand-cloud">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-brand-citrine via-brand-teal to-brand-teal-deep"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      </div>

      {/* Interactive Stage Buttons */}
      <div
        role="tablist"
        aria-label="Career Development Program 7 Stages"
        className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-7"
      >
        {stages.map((st, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={st.step}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                'flex flex-col rounded-xl border p-3 text-left transition-all',
                active
                  ? 'border-brand-charcoal bg-brand-charcoal text-white shadow-sm'
                  : 'border-brand-border bg-brand-offwhite text-brand-charcoal hover:border-brand-teal'
              )}
            >
              <span
                className={cn(
                  'font-mono text-[11px] font-bold',
                  active ? 'text-brand-citrine' : 'text-brand-teal-deep'
                )}
              >
                {st.step}
              </span>
              <span className="mt-1 text-xs font-bold leading-snug">{st.stage}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Output */}
      <motion.div
        key={activeStage.step}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mt-6 grid gap-6 rounded-2xl border border-brand-border bg-brand-offwhite p-6 md:grid-cols-12 md:items-center"
      >
        <div className="space-y-1 md:col-span-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-slate">Focus Area</p>
          <p className="text-base font-extrabold text-brand-charcoal">{activeStage.focus}</p>
        </div>
        <div className="flex items-start gap-3 md:col-span-8">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal-deep" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-slate">
              Student Experience / Practical Output
            </p>
            <p className="mt-1 text-sm leading-relaxed text-brand-charcoal">
              {activeStage.experience}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

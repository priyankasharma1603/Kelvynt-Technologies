'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Cpu } from 'lucide-react';
import { useState } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import type { TechnicalTrackSpec } from '@/types';

export function TechTracksExplorer({ tracks }: { tracks: TechnicalTrackSpec[] }) {
  const [selectedId, setSelectedId] = useState(tracks[0]?.id || 'web-dev');
  const current = tracks.find((t) => t.id === selectedId) || tracks[0];

  return (
    <div className="rounded-3xl border border-brand-dark-border bg-brand-carbon p-6 text-white shadow-2xl sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-dark-border pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-citrine">
            6 Core Technical Learning Tracks
          </p>
          <h3 className="mt-1 text-2xl font-extrabold text-white">
            Hands-On Foundations Built Around Real Industry Roles
          </h3>
        </div>
        <span className="text-xs text-brand-slate">Select one primary track per cohort</span>
      </div>

      {/* Animated Track Selector */}
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Technical learning tracks">
        {tracks.map((track) => {
          const active = track.id === current.id;
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(track.id)}
              className={cn(
                'relative rounded-full px-4 py-2 text-xs font-bold transition-colors',
                active
                  ? 'text-brand-carbon'
                  : 'border border-brand-dark-border bg-brand-charcoal text-slate-300 hover:border-brand-teal hover:text-white'
              )}
            >
              {active && (
                <motion.span
                  layoutId="tech-track-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-brand-citrine"
                />
              )}
              <span className="relative z-10">{track.track}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Track Details */}
      <motion.div
        key={current.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mt-6 grid gap-6 rounded-2xl border border-brand-dark-border bg-brand-carbon-soft p-6 lg:grid-cols-12"
      >
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center gap-2.5 text-brand-teal">
            <Cpu className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Core Topics / Modules</span>
          </div>
          <h4 className="text-xl font-extrabold text-white">{current.track}</h4>
          <p className="text-sm leading-relaxed text-slate-300">{current.coreTopics}</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {current.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-md border border-brand-dark-border bg-brand-carbon px-2.5 py-1 font-mono text-[11px] font-semibold text-brand-teal"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-brand-dark-border bg-brand-charcoal p-5 lg:col-span-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-citrine">
              Practical Outcome
            </p>
            <div className="mt-3 flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
              <p className="text-sm font-semibold leading-relaxed text-white">
                {current.practicalOutcome}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-brand-dark-border">
            <ButtonLink
              href={`/contact?type=program&program=core-career-development-program`}
              variant="primary"
              size="sm"
              className="w-full"
            >
              Enquire About {current.track}
              <ArrowRight className="h-3.5 w-3.5" />
            </ButtonLink>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

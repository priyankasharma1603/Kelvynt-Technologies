'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Code2, GraduationCap, Terminal } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const TABS = [
  {
    id: 'tech',
    label: 'Technology_Services.ts',
    icon: Code2,
    badge: 'B2B Engineering Vertical',
    lines: [
      { key: 'practice', value: '"Web • E-commerce • Custom Software • Mobile • AI"', color: 'text-brand-citrine' },
      { key: 'stack', value: '["Next.js", "TypeScript", "Express.js", "MongoDB"]', color: 'text-brand-teal' },
      { key: 'workflow', value: 'Understand -> Plan -> Design -> Build -> Test -> Support', color: 'text-slate-200' },
      { key: 'conversion', value: 'POST /api/v1/enquiries/project (Validated + Audited)', color: 'text-brand-teal' },
    ],
    ctaLabel: 'Explore Tech Solutions',
    ctaHref: '/services',
  },
  {
    id: 'career',
    label: 'Career_Development.json',
    icon: GraduationCap,
    badge: 'Student & Graduate Vertical',
    lines: [
      { key: 'tracks', value: 'Web Dev • Python & Data • AI • Security • UI/UX • QA', color: 'text-brand-citrine' },
      { key: 'readiness', value: 'Mini Project + GitHub + Resume + Mock Interview Prep', color: 'text-brand-teal' },
      { key: 'pilotOffers', value: 'Starter ₹999–₹1,499 | Core ₹1,999–₹2,999 (Proposed Pilot)', color: 'text-slate-200' },
      { key: 'promise', value: 'Practical learning & guidance — zero false job hype', color: 'text-brand-citrine' },
    ],
    ctaLabel: 'Explore Career Development',
    ctaHref: '/career-development',
  },
] as const;

export function HeroConsole() {
  const [activeTab, setActiveTab] = useState<'tech' | 'career'>('tech');
  const current = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-brand-dark-border bg-brand-carbon-soft/90 shadow-2xl backdrop-blur-md"
    >
      {/* Top window bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-dark-border bg-brand-carbon/80 px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-brand-slate">
          <Terminal className="h-3.5 w-3.5 text-brand-teal" />
          <span>kelvynt.architecture</span>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-brand-charcoal p-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'relative flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors',
                  active ? 'text-brand-carbon' : 'text-slate-300 hover:text-white'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="hero-console-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-md bg-brand-citrine"
                  />
                )}
                <Icon className="relative z-10 h-3 w-3" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Console content */}
      <motion.div
        key={current.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="space-y-4 p-6"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-teal/30 bg-brand-teal/10 px-3 py-1 text-[11px] font-semibold text-brand-teal">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-citrine" />
            {current.badge}
          </span>
          <span className="font-mono text-[11px] text-brand-slate">v1.1-ready</span>
        </div>

        <div className="space-y-2.5 rounded-xl border border-brand-dark-border bg-brand-carbon p-4 font-mono text-xs">
          {current.lines.map((line) => (
            <div key={line.key} className="leading-relaxed">
              <span className="text-brand-slate">{line.key}: </span>
              <span className={line.color}>{line.value}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-1">
          <Link
            href={current.ctaHref}
            className="group inline-flex items-center gap-2 text-xs font-bold text-brand-citrine hover:underline"
          >
            <span>{current.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
          <span className="text-[11px] text-brand-slate">Strict corporate data boundary</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

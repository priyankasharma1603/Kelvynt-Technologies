import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type BadgeTone = 'citrine' | 'teal' | 'charcoal' | 'dark-teal' | 'neutral';

const toneMap: Record<BadgeTone, string> = {
  citrine: 'bg-brand-citrine text-brand-carbon border border-brand-citrine-hover/40',
  teal: 'bg-brand-teal/15 text-brand-charcoal border border-brand-teal/40',
  'dark-teal': 'bg-brand-teal/15 text-brand-teal border border-brand-teal/35',
  charcoal: 'bg-brand-charcoal text-white border border-brand-dark-border',
  neutral: 'bg-brand-cloud text-brand-slate border border-brand-border',
};

export function Badge({
  children,
  tone = 'teal',
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-wide',
        toneMap[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

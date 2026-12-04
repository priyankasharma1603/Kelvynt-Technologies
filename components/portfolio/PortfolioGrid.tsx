'use client';

import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { StaggerCard, StaggerGrid } from '@/components/motion/MotionPrimitives';
import { Badge } from '@/components/ui/Badge';
import type { PortfolioProjectDTO } from '@/types';

export function PortfolioGrid({ projects }: { projects: PortfolioProjectDTO[] }) {
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter portfolio by category">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
              selectedCategory === cat
                ? 'bg-brand-charcoal text-brand-citrine'
                : 'border border-brand-border bg-white text-brand-charcoal hover:border-brand-teal'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <StaggerCard key={item.slug}>
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-brand-border bg-white shadow-card transition-shadow hover:shadow-card-hover">
              {item.screenshots[0] && (
                <div className="relative aspect-[16/10] w-full border-b border-brand-border bg-brand-carbon">
                  <Image
                    src={item.screenshots[0].url}
                    alt={item.screenshots[0].alt}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={item.entryType === 'client_case_study' ? 'citrine' : 'teal'}>
                      {item.entryType === 'client_case_study'
                        ? 'Client Case Study'
                        : 'Reference Blueprint'}
                    </Badge>
                    <span className="text-xs font-medium text-brand-slate">{item.industry}</span>
                  </div>
                  <h2 className="mt-3 text-lg font-extrabold text-brand-charcoal">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-brand-slate">{item.shortSummary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-brand-cloud px-2 py-0.5 text-[11px] font-bold text-brand-charcoal"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-5 border-t border-brand-border pt-4">
                  <Link
                    href={`/portfolio/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-teal-deep hover:underline"
                  >
                    View Case Study Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          </StaggerCard>
        ))}
      </StaggerGrid>
    </div>
  );
}

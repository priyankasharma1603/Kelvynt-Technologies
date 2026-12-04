'use client';

import { ArrowRight, Layers } from 'lucide-react';
import Link from 'next/link';
import { SpotlightDarkCard, StaggerCard, StaggerGrid } from '@/components/motion/MotionPrimitives';
import type { ServiceDTO } from '@/types';

export function DarkServicesBento({ services }: { services: ServiceDTO[] }) {
  return (
    <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((service, idx) => (
        <StaggerCard key={service.slug} className="h-full">
          <SpotlightDarkCard className="h-full p-6">
            <Link href={`/services/${service.slug}`} className="group flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-brand-citrine">
                    0{idx + 1}
                  </span>
                  <Layers className="h-4 w-4 text-brand-teal transition-transform duration-200 group-hover:scale-110" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white transition-colors group-hover:text-brand-citrine">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {service.shortSummary}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 border-t border-brand-dark-border pt-4 text-xs font-bold text-brand-teal">
                <span>View deliverables</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </Link>
          </SpotlightDarkCard>
        </StaggerCard>
      ))}
    </StaggerGrid>
  );
}

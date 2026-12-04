'use client';

import { Briefcase, Compass, GraduationCap, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { CollegeEnquiryForm } from '@/components/forms/CollegeEnquiryForm';
import { GeneralContactForm } from '@/components/forms/GeneralContactForm';
import { ProgramEnquiryForm } from '@/components/forms/ProgramEnquiryForm';
import { ProjectEnquiryForm } from '@/components/forms/ProjectEnquiryForm';
import { cn } from '@/lib/utils';
import type { ProgramDTO, SiteSettingsDTO } from '@/types';

type TabKey = 'project' | 'general' | 'program' | 'college';

export function ContactTabs({
  settings,
  programs,
  initialTab,
  initialService,
  initialProgram,
}: {
  settings: SiteSettingsDTO;
  programs: ProgramDTO[];
  initialTab: TabKey;
  initialService?: string;
  initialProgram?: string;
}) {
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);

  const tabs: { key: TabKey; label: string; desc: string; icon: typeof Briefcase }[] = [
    {
      key: 'project',
      label: 'Project Enquiry',
      desc: 'Web, Software, Mobile, AI, UI/UX',
      icon: Briefcase,
    },
    {
      key: 'general',
      label: 'General Contact',
      desc: 'Partnerships & Questions',
      icon: MessageSquare,
    },
    {
      key: 'program',
      label: 'Program Enquiry',
      desc: 'Career Development Tracks',
      icon: Compass,
    },
    {
      key: 'college',
      label: 'College / Institutional',
      desc: 'Campus Workshops & Cohorts',
      icon: GraduationCap,
    },
  ];

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Choose an enquiry form"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const selected = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'flex flex-col items-start rounded-2xl border p-4 text-left transition-all',
                selected
                  ? 'border-brand-charcoal bg-brand-charcoal text-white shadow-sm'
                  : 'border-brand-border bg-white text-brand-charcoal hover:border-brand-teal'
              )}
            >
              <Icon
                className={cn('h-5 w-5', selected ? 'text-brand-citrine' : 'text-brand-teal-deep')}
              />
              <span className="mt-2.5 text-sm font-bold">{tab.label}</span>
              <span
                className={cn(
                  'mt-0.5 text-[11px]',
                  selected ? 'text-slate-300' : 'text-brand-slate'
                )}
              >
                {tab.desc}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl border border-brand-border bg-white p-6 shadow-card sm:p-8">
        {activeTab === 'project' && (
          <>
            <h2 className="text-xl font-extrabold text-brand-charcoal">
              Discuss a Technology Project
            </h2>
            <p className="mb-6 mt-1 text-sm text-brand-slate">
              Share your project scope, target timeline, and optional RFP brief.
            </p>
            <ProjectEnquiryForm
              settings={settings}
              defaultServiceType={initialService}
              sourcePage="/contact?type=project"
            />
          </>
        )}

        {activeTab === 'general' && (
          <>
            <h2 className="text-xl font-extrabold text-brand-charcoal">General Contact Form</h2>
            <p className="mb-6 mt-1 text-sm text-brand-slate">
              Reach our startup team for general questions, mentor enquiries, or partnerships.
            </p>
            <GeneralContactForm sourcePage="/contact?type=general" />
          </>
        )}

        {activeTab === 'program' && (
          <>
            <h2 className="text-xl font-extrabold text-brand-charcoal">
              Career Development Program Enquiry
            </h2>
            <p className="mb-6 mt-1 text-sm text-brand-slate">
              Request upcoming cohort dates, technical track outlines, and confirmed fees.
            </p>
            <ProgramEnquiryForm
              programs={programs}
              settings={settings}
              defaultProgramSlug={initialProgram}
              sourcePage="/contact?type=program"
            />
          </>
        )}

        {activeTab === 'college' && (
          <>
            <h2 className="text-xl font-extrabold text-brand-charcoal">
              College / Institutional Collaboration Enquiry
            </h2>
            <p className="mb-6 mt-1 text-sm text-brand-slate">
              Coordinate campus Career Discovery workshops or College Group Cohorts.
            </p>
            <CollegeEnquiryForm settings={settings} sourcePage="/contact?type=college" />
          </>
        )}
      </div>
    </div>
  );
}

import { ArrowRight, CheckCircle2, Compass, ShieldAlert } from 'lucide-react';
import { ScrollReveal, StaggerCard, StaggerGrid } from '@/components/motion/MotionPrimitives';
import { CareerJourneyStepper } from '@/components/sections/CareerJourneyStepper';
import { TechTracksExplorer } from '@/components/sections/TechTracksExplorer';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  CAREER_PROGRAM_STAGES,
  CAREER_READINESS_MODULES,
  STUDENT_PRICING_TIERS,
  TECHNICAL_LEARNING_TRACKS,
} from '@/content/initial-data';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Career Development Program | KELVYNT Technologies',
  description:
    'Student-friendly Career Development combining 6 hands-on technical learning tracks, a mini project, 8 career-readiness modules, and transparent pilot pricing.',
  path: '/career-development',
});

export default function CareerDevelopmentPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Career Development', path: '/career-development' },
        ])}
      />

      {/* Dark Atmospheric Header */}
      <section className="relative overflow-hidden bg-brand-carbon pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="animate-ribbon pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(212,223,85,0.18),rgba(43,191,154,0.14)_50%,transparent_75%)] blur-2xl"
        />
        <div className="container-site relative z-10">
          <Badge tone="citrine">Career Development Vertical</Badge>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Technical Learning Core + Practical Career Readiness
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Built for college students and fresh graduates who want clarity on real technology
            roles, hands-on mini projects, and honest interview preparation—not motivational fluff
            or unverified placement claims.
          </p>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <ButtonLink href="/programs" variant="primary" size="lg">
              Explore Cohort Formats &amp; Fees
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/contact?type=program" variant="outline-dark" size="lg">
              Enquire Now
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Light Section: Objectives + Interactive 7-Stage Stepper */}
      <section className="bg-brand-offwhite py-16 lg:py-20">
        <div className="container-site space-y-14">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Program Philosophy"
              title="Six Clear Objectives for Emerging Talent"
              description="The technical learning component is the core of the program; career-readiness modules support that foundation."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                'Understand technology roles, job functions, and realistic entry-level pathways.',
                'Build foundational practical knowledge in a selected technical track through guided practice.',
                'Create small practical mini-projects and practice explaining how they work.',
                'Prepare or refine an entry-level resume, LinkedIn profile, and GitHub portfolio.',
                'Strengthen communication, teamwork, problem-solving, and interview confidence.',
                'Clarify realistic next learning steps—without promising guaranteed placement.',
              ].map((obj, idx) => (
                <div
                  key={obj}
                  className="flex items-start gap-3 rounded-2xl border border-brand-border bg-white p-5 shadow-card"
                >
                  <span className="font-mono text-xs font-extrabold text-brand-teal-deep">
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-brand-charcoal">{obj}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <CareerJourneyStepper stages={CAREER_PROGRAM_STAGES} />
        </div>
      </section>

      {/* Dark Section: 6 Technical Tracks Explorer */}
      <section className="border-y border-brand-dark-border bg-brand-charcoal py-16 text-white lg:py-20">
        <div className="container-site">
          <TechTracksExplorer tracks={TECHNICAL_LEARNING_TRACKS} />
        </div>
      </section>

      {/* Light Section: 8 Career-Readiness Modules + Startup Pricing */}
      <section className="bg-brand-offwhite py-16 lg:py-20">
        <div className="container-site space-y-16">
          <div>
            <ScrollReveal>
              <SectionHeading
                eyebrow="Supporting Modules"
                title="Eight Career-Readiness Modules"
                description="Practical habits and tangible outputs built alongside your selected technical track."
              />
            </ScrollReveal>
            <StaggerGrid className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CAREER_READINESS_MODULES.map((mod) => (
                <StaggerCard key={mod.module}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-brand-border bg-white p-5 shadow-card">
                    <div>
                      <div className="flex items-center gap-2 text-brand-teal-deep">
                        <Compass className="h-4 w-4" />
                        <h3 className="text-sm font-extrabold text-brand-charcoal">{mod.module}</h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-brand-slate">
                        {mod.coverage}
                      </p>
                    </div>
                    <div className="mt-4 border-t border-brand-border pt-3 text-xs">
                      <span className="font-bold text-brand-charcoal">Output: </span>
                      <span className="text-brand-teal-deep font-semibold">
                        {mod.expectedOutput}
                      </span>
                    </div>
                  </div>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>

          {/* Startup Pricing & Affordability Options (SRS §7) */}
          <div className="rounded-3xl border border-brand-border bg-white p-7 shadow-card sm:p-10">
            <SectionHeading
              eyebrow="Transparent Student Pricing"
              title="Proposed Introductory Pilot Commercials"
              description="Designed to remain accessible for college students. Final approved fees, taxes, early-bird dates, and refund terms are confirmed prior to cohort registration."
            />

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STUDENT_PRICING_TIERS.map((tier) => (
                <div
                  key={tier.slug}
                  className="flex flex-col justify-between rounded-2xl border border-brand-border bg-brand-offwhite p-5"
                >
                  <div>
                    <h3 className="text-base font-extrabold text-brand-charcoal">{tier.offer}</h3>
                    <p className="mt-2 text-2xl font-extrabold text-brand-teal-deep">
                      {tier.suggestedFee}
                    </p>
                    {tier.pilotHighlight && (
                      <p className="mt-1 text-[11px] font-bold text-brand-charcoal">
                        {tier.pilotHighlight}
                      </p>
                    )}
                    <p className="mt-2 text-xs leading-relaxed text-brand-slate">
                      {tier.structure}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-brand-border pt-3 text-[11px] text-brand-charcoal">
                    {tier.bestSuitedFor}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 border-t border-brand-border pt-6 text-xs text-brand-charcoal sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                <span>
                  Early-bird pilot discount (10–15% with a defined end date) and limited need-based
                  scholarship seats considered where approved.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                <span>
                  College group cohorts reduce per-student pricing when institutions confirm batch
                  size and delivery format.
                </span>
              </div>
            </div>
          </div>

          {/* Important Promise Banner */}
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 text-xs leading-relaxed text-brand-charcoal">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <p className="font-extrabold">Important Promise &amp; Scope Boundary</p>
                <p className="mt-1">
                  KELVYNT Career Development provides practical technical learning and career
                  preparation. We never promise guaranteed jobs, internships, placements, salary
                  outcomes, or guaranteed career matches. Certificates or participation records are
                  advertised and issued strictly upon genuine completion. Submitting an enquiry
                  does not create a student portal account.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { ArrowRight, Calendar, Clock, Users } from 'lucide-react';
import { StaggerCard, StaggerGrid } from '@/components/motion/MotionPrimitives';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { getPublicPrograms } from '@/lib/cms/server-data';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Programs & Courses | KELVYNT Technologies',
  description:
    'Explore KELVYNT student-friendly Career Development cohorts, Starter Tracks, and workshops with transparent duration, format, pilot pricing, and FAQs.',
  path: '/programs',
});

export default async function ProgramsListingPage() {
  const programs = await getPublicPrograms();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Programs', path: '/programs' },
        ])}
      />

      <section className="relative overflow-hidden bg-brand-carbon pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />
        <div className="container-site relative z-10">
          <Badge tone="citrine">Programs &amp; Pilot Cohorts</Badge>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Student-Friendly Programs Built Around Practical Output
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Compare program duration, delivery format, technical track options, proposed pilot
            fees, exclusions, and FAQs before submitting an enquiry.
          </p>
        </div>
      </section>

      <section className="bg-brand-offwhite py-16 lg:py-20">
        <div className="container-site space-y-8">
          <StaggerGrid className="grid gap-7 lg:grid-cols-3">
            {programs.map((program) => (
              <StaggerCard key={program.slug}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-brand-border bg-white p-7 shadow-card transition-shadow hover:shadow-card-hover">
                  <div>
                    <Badge tone={program.programKind === 'career_discovery' ? 'teal' : 'citrine'}>
                      {program.programKind === 'career_discovery'
                        ? 'Orientation Workshop'
                        : 'Career Development Track'}
                    </Badge>
                    <h2 className="mt-4 text-xl font-extrabold text-brand-charcoal">
                      {program.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                      {program.tagline}
                    </p>

                    <div className="mt-5 space-y-2.5 border-t border-brand-border pt-4 text-xs text-brand-charcoal">
                      <div className="flex items-start gap-2">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                        <span>
                          <strong>Duration:</strong> {program.duration}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                        <span>
                          <strong>Format:</strong> {program.deliveryFormat}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Users className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                        <span>
                          <strong>Eligibility:</strong> {program.eligibility}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5 border-t border-brand-border pt-5">
                    <ButtonLink href={`/programs/${program.slug}`} variant="charcoal">
                      Explore Full Program Details
                      <ArrowRight className="h-4 w-4" />
                    </ButtonLink>
                    <ButtonLink
                      href={`/contact?type=program&program=${encodeURIComponent(program.slug)}`}
                      variant="primary"
                    >
                      Enquire Now
                    </ButtonLink>
                  </div>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>

          <div className="rounded-2xl border border-brand-border bg-white p-5 text-xs leading-relaxed text-brand-slate">
            <strong className="text-brand-charcoal">Boundary Notice:</strong> Submitting an enquiry
            requests cohort dates and approved pricing from KELVYNT Technologies. It does not create
            a student account, LMS profile, or confirmed enrolment.
          </div>
        </div>
      </section>
    </>
  );
}

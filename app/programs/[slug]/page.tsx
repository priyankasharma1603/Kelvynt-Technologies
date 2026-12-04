import { CheckCircle2, HelpCircle, ShieldAlert } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProgramEnquiryForm } from '@/components/forms/ProgramEnquiryForm';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { initialPrograms } from '@/content/initial-data';
import {
  getPublicProgramBySlug,
  getPublicPrograms,
  getPublicSettings,
} from '@/lib/cms/server-data';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const dynamicParams = true;

export async function generateStaticParams() {
  return initialPrograms.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = await getPublicProgramBySlug(slug);
  if (!program) {
    return buildPageMetadata({
      title: 'Program Not Found | KELVYNT Technologies',
      description: 'Requested program page not found.',
      path: `/programs/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: program.seoTitle,
    description: program.metaDescription,
    path: `/programs/${program.slug}`,
  });
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [program, allPrograms, settings] = await Promise.all([
    getPublicProgramBySlug(slug),
    getPublicPrograms(),
    getPublicSettings(),
  ]);

  if (!program) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Programs', path: '/programs' },
          { name: program.title, path: `/programs/${program.slug}` },
        ])}
      />

      <section className="relative overflow-hidden bg-brand-carbon pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />
        <div className="container-site relative z-10">
          <Link href="/programs" className="text-xs font-semibold text-brand-teal hover:underline">
            ← Back to Programs
          </Link>
          <div className="mt-4 max-w-3xl space-y-4">
            <Badge tone="citrine">
              {program.programKind === 'career_discovery'
                ? 'Career Discovery Session'
                : 'Career Development Program'}
            </Badge>
            <h1 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              {program.title}
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {program.tagline}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href="#program-enquiry" variant="primary" size="lg">
                Enquire Now
              </ButtonLink>
              <ButtonLink
                href={`/contact?type=program&program=${encodeURIComponent(program.slug)}`}
                variant="outline-dark"
                size="lg"
              >
                Request Cohort Schedule
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-offwhite py-16">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-2xl border border-brand-border bg-white p-7 shadow-card">
              <h2 className="text-xl font-extrabold text-brand-charcoal">
                Overview &amp; Objectives
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-charcoal">
                {program.overview}
              </p>
              <h3 className="mt-5 text-sm font-bold text-brand-charcoal">Learning Objectives</h3>
              <ul className="mt-2.5 space-y-2 text-sm text-brand-charcoal">
                {program.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
              <h3 className="mt-5 text-sm font-bold text-brand-charcoal">Suitable Audience</h3>
              <ul className="mt-2.5 space-y-2 text-sm text-brand-slate">
                {program.suitableAudience.map((aud) => (
                  <li key={aud} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal-deep" />
                    <span>{aud}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-brand-border bg-white p-7 shadow-card">
              <h2 className="text-xl font-extrabold text-brand-charcoal">
                Structure &amp; Session Outline
              </h2>
              <dl className="mt-4 grid gap-4 rounded-xl border border-brand-border bg-brand-offwhite p-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-bold text-brand-slate">Duration</dt>
                  <dd className="mt-1 font-bold text-brand-charcoal">{program.duration}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold text-brand-slate">Delivery Format</dt>
                  <dd className="mt-1 font-bold text-brand-charcoal">{program.deliveryFormat}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold text-brand-slate">Weekly Schedule</dt>
                  <dd className="mt-1 font-bold text-brand-charcoal">{program.schedule}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold text-brand-slate">Cohort Dates</dt>
                  <dd className="mt-1 font-bold text-brand-charcoal">{program.cohortDates}</dd>
                </div>
              </dl>

              <div className="mt-6 space-y-3">
                {program.sessionPlan.map((session) => (
                  <div
                    key={session.title}
                    className="rounded-xl border border-brand-border bg-brand-offwhite p-4"
                  >
                    <h3 className="text-sm font-bold text-brand-charcoal">{session.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-brand-slate">
                      {session.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-brand-border bg-white p-7 shadow-card">
              <h2 className="text-xl font-extrabold text-brand-charcoal">
                Technical Tracks &amp; Sample Mini-Project
              </h2>
              <div className="mt-4 space-y-4">
                {program.careerDomains.map((group) => (
                  <div key={group.group}>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-teal-deep">
                      {group.group}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {group.domains.map((dom) => (
                        <span
                          key={dom}
                          className="rounded-lg border border-brand-border bg-brand-offwhite px-3 py-1 text-xs font-bold text-brand-charcoal"
                        >
                          {dom}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="mt-6 text-sm font-bold text-brand-charcoal">Guided Activities</h3>
              <ul className="mt-2 space-y-2 text-sm text-brand-charcoal">
                {program.activities.map((act) => (
                  <li key={act} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>

              {program.sampleExercise && (
                <div className="mt-4 rounded-xl border border-brand-border bg-brand-offwhite p-4 text-xs leading-relaxed text-brand-charcoal">
                  <strong>Sample Project Expectation:</strong> {program.sampleExercise}
                </div>
              )}

              {program.expertInteractionNote && (
                <p className="mt-4 text-xs leading-relaxed text-brand-slate">
                  <strong className="text-brand-charcoal">Mentor Verification Note:</strong>{' '}
                  {program.expertInteractionNote}
                </p>
              )}
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
                <h2 className="text-lg font-extrabold text-brand-charcoal">
                  Program Inclusions
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-brand-charcoal">
                  {program.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
                <h2 className="text-lg font-extrabold text-brand-charcoal">
                  Eligibility &amp; Prerequisites
                </h2>
                <div className="mt-3 space-y-3 text-xs leading-relaxed text-brand-charcoal">
                  <p>
                    <strong>Eligibility:</strong> {program.eligibility}
                  </p>
                  <p>
                    <strong>Prerequisites:</strong> {program.prerequisites}
                  </p>
                  <p>
                    <strong>Cohort Capacity:</strong> {program.capacity}
                  </p>
                </div>
              </div>
            </div>

            {program.faqs.length > 0 && (
              <div className="rounded-2xl border border-brand-border bg-white p-7 shadow-card">
                <h2 className="text-xl font-extrabold text-brand-charcoal">
                  Frequently Asked Questions
                </h2>
                <div className="mt-5 space-y-4">
                  {program.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="border-b border-brand-border pb-4 last:border-0 last:pb-0"
                    >
                      <h3 className="flex items-start gap-2 text-sm font-bold text-brand-charcoal">
                        <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                        <span>{faq.question}</span>
                      </h3>
                      <p className="mt-2 pl-6 text-sm text-brand-slate">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div
              id="program-enquiry"
              className="scroll-mt-24 rounded-2xl border border-brand-border bg-white p-7 shadow-card"
            >
              <h2 className="text-xl font-extrabold text-brand-charcoal">
                Enquire About This Program
              </h2>
              <p className="mt-1.5 text-sm text-brand-slate">
                Request upcoming batch dates, detailed track modules, and confirmed pricing terms.
              </p>
              <div className="mt-6">
                <ProgramEnquiryForm
                  programs={allPrograms}
                  settings={settings}
                  defaultProgramSlug={program.slug}
                  sourcePage={`/programs/${program.slug}`}
                />
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
              <h2 className="text-base font-extrabold text-brand-charcoal">
                Commercials, Exclusions &amp; Refund Policy
              </h2>
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-brand-charcoal">
                <p>
                  <strong>Fee Structure:</strong> {program.commercials.feeDisplay}
                </p>
                {program.commercials.exclusionsNote && (
                  <p>
                    <strong>Exclusions:</strong> {program.commercials.exclusionsNote}
                  </p>
                )}
                <p>
                  <strong>Taxes:</strong> {program.commercials.taxesNote}
                </p>
                <p>
                  <strong>Payment Methods:</strong> {program.commercials.paymentSchedule}
                </p>
                <p>
                  <strong>Discounts / Scholarships:</strong> {program.commercials.scholarshipsNote}
                </p>
                <p>
                  <strong>Cancellation / Refund:</strong> {program.commercials.refundPolicy}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
              <h2 className="text-base font-extrabold text-brand-charcoal">
                Enquiry &amp; Next Steps
              </h2>
              <ol className="mt-3 list-decimal space-y-2 pl-4 text-xs leading-relaxed text-brand-charcoal">
                {program.enquirySteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              {program.futurePortalUrl && (
                <div className="mt-4">
                  <a
                    href={program.futurePortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-brand-teal-deep underline"
                  >
                    Open Future Student Portal →
                  </a>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 text-xs leading-relaxed text-brand-charcoal">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div>
                  <p className="font-extrabold">Important Promise</p>
                  <p className="mt-1.5">{program.responsibleDisclaimer}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

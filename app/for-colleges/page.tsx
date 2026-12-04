import { CheckCircle2, GraduationCap, ShieldCheck, Users } from 'lucide-react';
import { CollegeEnquiryForm } from '@/components/forms/CollegeEnquiryForm';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getPublicSettings } from '@/lib/cms/server-data';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'For Colleges & Institutions | KELVYNT Technologies',
  description:
    'Partner with KELVYNT Technologies for campus Career Discovery workshops and affordable College Group Cohorts.',
  path: '/for-colleges',
});

export default async function ForCollegesPage() {
  const settings = await getPublicSettings();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'For Colleges', path: '/for-colleges' },
        ])}
      />

      <section className="relative overflow-hidden bg-brand-carbon pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />
        <div className="container-site relative z-10">
          <Badge tone="citrine">Institutional Partnerships</Badge>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Structured Campus Workshops &amp; Student Group Cohorts
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            We collaborate with colleges and academic departments to give students hands-on
            technical exposure and career-readiness guidance tailored to semester schedules.
          </p>
        </div>
      </section>

      <section className="bg-brand-offwhite py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <SectionHeading
              eyebrow="Institutional Models"
              title="Built Around Academic Schedules &amp; Student Budgets"
            />

            <div className="space-y-4">
              {[
                {
                  title: 'Career Discovery Workshop',
                  desc: 'Single orientation session (proposed ₹299–₹499 equivalent / group rate) helping students compare real industry paths.',
                },
                {
                  title: 'College Group Cohort',
                  desc: 'Institution-sponsored group batch (target ₹499–₹1,499 per student based on cohort size & delivery format) covering technical tracks + career readiness.',
                },
                {
                  title: 'Departmental Technical Seminars',
                  desc: 'Focused workshops on Web Development, Python & Data, AI Guardrails, Cybersecurity, UI/UX, or QA Testing.',
                },
              ].map((format) => (
                <div
                  key={format.title}
                  className="rounded-2xl border border-brand-border bg-white p-5 shadow-card"
                >
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="h-5 w-5 text-brand-teal-deep" />
                    <h2 className="text-base font-extrabold text-brand-charcoal">{format.title}</h2>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-brand-slate">{format.desc}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
              <div className="flex items-center gap-2 text-brand-charcoal">
                <ShieldCheck className="h-5 w-5 text-brand-teal-deep" />
                <h3 className="text-base font-extrabold">Institutional Trust Commitments</h3>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-brand-charcoal">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                  <span>Transparent track outlines and confirmed speaker details before scheduling</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                  <span>Zero guaranteed placement, internship, or salary claims</span>
                </li>
                <li className="flex items-start gap-2">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                  <span>No student account storage or academic PII collected on the corporate site</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              id="institutional-enquiry"
              className="scroll-mt-24 rounded-3xl border border-brand-border bg-white p-7 shadow-card sm:p-8"
            >
              <h2 className="text-2xl font-extrabold text-brand-charcoal">
                College / Institutional Enquiry Form
              </h2>
              <p className="mt-2 text-sm text-brand-slate">
                Share your institution details, student cohort profile, and preferred format.
              </p>
              <div className="mt-6">
                <CollegeEnquiryForm settings={settings} sourcePage="/for-colleges" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

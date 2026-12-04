import { ArrowRight, Building2, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getPublicServices } from '@/lib/cms/server-data';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'For Businesses | KELVYNT Technologies',
  description:
    'Business technology solutions, lean six-stage engineering delivery, and project proposal requests at KELVYNT Technologies.',
  path: '/for-businesses',
});

export default async function ForBusinessesPage() {
  const services = await getPublicServices();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'For Businesses', path: '/for-businesses' },
        ])}
      />

      <section className="relative overflow-hidden bg-brand-carbon pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />
        <div className="container-site relative z-10">
          <Badge tone="citrine">For Businesses &amp; Founders</Badge>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Digital Systems Built for What&rsquo;s Next
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Strategy, design, and engineering that turn complex business needs into dependable
            websites, custom software, commerce platforms, mobile apps, and automation.
          </p>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <ButtonLink href="/contact?type=project" variant="primary" size="lg">
              Request a Project Quote
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/services" variant="outline-dark" size="lg">
              Browse All 8 Services
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-brand-offwhite py-16 lg:py-20">
        <div className="container-site space-y-16">
          <div>
            <SectionHeading
              eyebrow="Lean Six-Stage Delivery"
              title="Understand, Plan, Design, Build, Test &amp; Support"
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  step: '01. Understand & Plan',
                  desc: 'Clarify objectives, non-goals, data boundaries, and sprint milestones.',
                },
                {
                  step: '02. Design & Build',
                  desc: 'Engineer clean Next.js, TypeScript, Node.js, and MongoDB systems.',
                },
                {
                  step: '03. Test & Support',
                  desc: 'Verify validation, security, accessibility, SEO, and ongoing maintenance.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-brand-border bg-white p-6 shadow-card"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-teal-deep">
                    {item.step}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-brand-charcoal">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Service Practice Areas" title="Explore Our Capabilities" />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="group rounded-2xl border border-brand-border bg-white p-5 shadow-sm transition-colors hover:border-brand-teal"
                >
                  <Layers className="h-5 w-5 text-brand-teal-deep" />
                  <h3 className="mt-3 text-base font-bold text-brand-charcoal group-hover:text-brand-teal-deep">
                    {svc.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-slate">
                    {svc.shortSummary}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-8 rounded-3xl border border-brand-border bg-white p-8 shadow-card lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-8">
              <div className="flex items-center gap-2 text-brand-teal-deep">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Startup-Lean Commercial Assurance
                </span>
              </div>
              <h2 className="text-2xl font-extrabold text-brand-charcoal">
                Focused Delivery Without Agency Bloat
              </h2>
              <ul className="grid gap-2.5 text-sm text-brand-charcoal sm:grid-cols-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                  <span>Clean TypeScript repositories &amp; handover docs</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                  <span>Server-side input validation &amp; strict security hygiene</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-brand-carbon p-6 text-white">
                <Building2 className="h-6 w-6 text-brand-citrine" />
                <p className="mt-3 text-base font-bold">Ready to Scope Your Build?</p>
                <p className="mt-1 text-xs text-slate-300">
                  Submit your requirements through our validated project enquiry intake.
                </p>
                <div className="mt-4">
                  <ButtonLink href="/contact?type=project" variant="primary" className="w-full">
                    Discuss a Project
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

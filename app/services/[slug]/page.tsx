import { ArrowRight, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { initialServices } from '@/content/initial-data';
import { getPublicPortfolio, getPublicServiceBySlug } from '@/lib/cms/server-data';
import { breadcrumbJsonLd, buildPageMetadata, serviceJsonLd } from '@/lib/seo';

export const dynamicParams = true;

export async function generateStaticParams() {
  return initialServices.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getPublicServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: 'Service Not Found | KELVYNT Technologies',
      description: 'Requested service page not found.',
      path: `/services/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: service.seoTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, portfolio] = await Promise.all([
    getPublicServiceBySlug(slug),
    getPublicPortfolio(),
  ]);

  if (!service) {
    notFound();
  }

  const relatedStudies = portfolio.filter((p) =>
    service.relatedCaseStudySlugs.includes(p.slug)
  );
  const projectEnquiryHref = `/contact?type=project&service=${encodeURIComponent(service.category)}`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Tech Solutions', path: '/services' },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: service.title,
          description: service.valueProposition,
          slug: service.slug,
        })}
      />

      <section className="relative overflow-hidden bg-brand-carbon pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />
        <div className="container-site relative z-10">
          <Link href="/services" className="text-xs font-semibold text-brand-teal hover:underline">
            ← Back to Tech Solutions
          </Link>
          <div className="mt-4 max-w-3xl space-y-4">
            <Badge tone="citrine">{service.category}</Badge>
            <h1 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              {service.title}
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {service.valueProposition}
            </p>
            <div className="pt-2">
              <ButtonLink href={projectEnquiryHref} variant="primary" size="lg">
                Discuss a {service.title} Project
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-offwhite py-16 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-teal-deep">
                  Typical Customer Problem
                </p>
                <p className="mt-3 text-sm leading-relaxed text-brand-charcoal">
                  {service.customerProblem}
                </p>
              </div>
              <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-teal-deep">
                  KELVYNT Solution Approach
                </p>
                <p className="mt-3 text-sm leading-relaxed text-brand-charcoal">
                  {service.solutionApproach}
                </p>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
                <h2 className="text-lg font-extrabold text-brand-charcoal">What KELVYNT Delivers</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-brand-charcoal">
                  {service.whatWeDeliver.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
                <h2 className="text-lg font-extrabold text-brand-charcoal">
                  Outside Standard Scope
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-brand-slate">
                  {service.outsideScope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-slate" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-border bg-white p-7 shadow-card">
              <h2 className="text-xl font-extrabold text-brand-charcoal">Project Stages</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {service.deliveryStages.map((stage) => (
                  <div
                    key={stage.stage}
                    className="rounded-xl border border-brand-border bg-brand-offwhite p-4"
                  >
                    <h3 className="text-sm font-bold text-brand-charcoal">{stage.stage}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-brand-slate">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
                <h2 className="text-lg font-extrabold text-brand-charcoal">Deliverables</h2>
                <ul className="mt-4 space-y-2 text-sm text-brand-charcoal">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal-deep" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
                <h2 className="text-lg font-extrabold text-brand-charcoal">Client Inputs Required</h2>
                <ul className="mt-4 space-y-2 text-sm text-brand-charcoal">
                  {service.clientInputsRequired.map((input) => (
                    <li key={input} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-charcoal" />
                      <span>{input}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {service.faqs.length > 0 && (
              <div className="rounded-2xl border border-brand-border bg-white p-7 shadow-card">
                <h2 className="text-xl font-extrabold text-brand-charcoal">
                  Frequently Asked Questions
                </h2>
                <div className="mt-5 space-y-5">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="border-b border-brand-border pb-4 last:border-0 last:pb-0"
                    >
                      <h3 className="flex items-start gap-2 text-sm font-bold text-brand-charcoal">
                        <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                        <span>{faq.question}</span>
                      </h3>
                      <p className="mt-2 pl-6 text-sm leading-relaxed text-brand-slate">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
              <h2 className="text-base font-extrabold text-brand-charcoal">
                Relevant Technologies &amp; Tooling
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-brand-border bg-brand-offwhite px-3 py-1 text-xs font-semibold text-brand-charcoal"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {relatedStudies.length > 0 && (
              <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
                <h2 className="text-base font-extrabold text-brand-charcoal">
                  Related Architecture &amp; Portfolio
                </h2>
                <div className="mt-4 space-y-3">
                  {relatedStudies.map((cs) => (
                    <Link
                      key={cs.slug}
                      href={`/portfolio/${cs.slug}`}
                      className="block rounded-xl border border-brand-border bg-brand-offwhite p-3.5 transition-colors hover:border-brand-teal"
                    >
                      <span className="text-[11px] font-bold text-brand-teal-deep">
                        {cs.category}
                      </span>
                      <p className="mt-1 text-sm font-bold text-brand-charcoal">{cs.title}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-brand-dark-border bg-brand-carbon p-6 text-white">
              <h2 className="text-lg font-bold text-white">Request a {service.title} Proposal</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Submit your project brief—your selected service category is pre-filled cleanly.
              </p>
              <div className="mt-5">
                <ButtonLink href={projectEnquiryHref} variant="primary" className="w-full">
                  Enquire About {service.title}
                </ButtonLink>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

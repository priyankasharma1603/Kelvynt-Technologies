import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import Link from 'next/link';
import { ScrollReveal, StaggerCard, StaggerGrid } from '@/components/motion/MotionPrimitives';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getPublicServices } from '@/lib/cms/server-data';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Tech Solutions & Technology Services | KELVYNT Technologies',
  description:
    'Explore KELVYNT Technologies B2B services across Web Development, E-commerce, Custom Software, Mobile Apps, AI & Automation, UI/UX, Digital Growth, and Support.',
  path: '/services',
});

const SERVICE_GROUPS = [
  {
    groupTitle: 'Digital Product & Platform Engineering',
    groupDesc: 'Websites, e-commerce storefronts, bespoke software, and mobile applications.',
    categories: [
      'Web Development',
      'E-commerce Development',
      'Software Development',
      'Mobile Applications',
    ],
  },
  {
    groupTitle: 'Intelligence, Design, Growth & Support',
    groupDesc:
      'Guardrailed AI automation, accessible UI/UX systems, technical SEO, and ongoing maintenance.',
    categories: ['AI & Automation', 'UI/UX Design', 'Digital Growth', 'Maintenance & Support'],
  },
];

export default async function ServicesOverviewPage() {
  const services = await getPublicServices();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Tech Solutions', path: '/services' },
        ])}
      />

      <section className="relative overflow-hidden bg-brand-carbon pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="animate-ribbon pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(212,223,85,0.16),rgba(43,191,154,0.12)_50%,transparent_75%)] blur-2xl"
        />
        <div className="container-site relative z-10">
          <Badge tone="dark-teal">Technology Services Catalogue</Badge>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Digital Systems Built for What&rsquo;s Next
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Inspect each practice area for customer problems addressed, explicit deliverables, scope
            boundaries, delivery stages, FAQs, and contextual quote links.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/contact?type=project" variant="primary" size="lg">
              Discuss a Project
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/portfolio" variant="outline-dark" size="lg">
              View Portfolio
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-brand-offwhite py-16 lg:py-20">
        <div className="container-site space-y-16">
          {SERVICE_GROUPS.map((group) => {
            const matched = services.filter((s) => group.categories.includes(s.category));
            if (matched.length === 0) return null;

            return (
              <div key={group.groupTitle}>
                <ScrollReveal>
                  <SectionHeading title={group.groupTitle} description={group.groupDesc} />
                </ScrollReveal>
                <StaggerGrid className="mt-8 grid gap-6 md:grid-cols-2">
                  {matched.map((svc) => (
                    <StaggerCard key={svc.slug}>
                      <div className="flex h-full flex-col justify-between rounded-2xl border border-brand-border bg-white p-7 shadow-card transition-shadow hover:shadow-card-hover">
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <Badge tone="teal">{svc.category}</Badge>
                            <Layers className="h-5 w-5 text-brand-slate" />
                          </div>
                          <h3 className="mt-4 text-xl font-extrabold text-brand-charcoal">
                            {svc.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                            {svc.valueProposition}
                          </p>
                          <ul className="mt-4 space-y-1.5 border-t border-brand-border pt-4 text-xs text-brand-charcoal">
                            {svc.whatWeDeliver.slice(0, 3).map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-teal-deep" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-brand-border pt-5">
                          <ButtonLink href={`/services/${svc.slug}`} variant="charcoal" size="sm">
                            Explore {svc.title}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </ButtonLink>
                          <Link
                            href={`/contact?type=project&service=${encodeURIComponent(svc.category)}`}
                            className="text-xs font-bold text-brand-teal-deep hover:underline"
                          >
                            Request a Quote →
                          </Link>
                        </div>
                      </div>
                    </StaggerCard>
                  ))}
                </StaggerGrid>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

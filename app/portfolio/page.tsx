import { ShieldCheck } from 'lucide-react';
import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { getPublicPortfolio } from '@/lib/cms/server-data';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Portfolio & Solution Blueprints | KELVYNT Technologies',
  description:
    'Review KELVYNT Technologies approved projects, architectural blueprints, and verified capabilities.',
  path: '/portfolio',
});

export default async function PortfolioPage() {
  const projects = await getPublicPortfolio();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ])}
      />

      <section className="relative overflow-hidden bg-brand-carbon pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />
        <div className="container-site relative z-10">
          <Badge tone="citrine">Portfolio &amp; Engineering Proof</Badge>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Verified Projects &amp; Architectural Blueprints
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Only genuine projects and approved assets appear here. Private repositories, credentials,
            and unverified results are never disclosed.
          </p>
        </div>
      </section>

      <section className="bg-brand-offwhite py-14 lg:py-16">
        <div className="container-site space-y-10">
          <div className="flex items-start gap-3 rounded-2xl border border-brand-border bg-white p-4 text-xs leading-relaxed text-brand-slate shadow-sm">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal-deep" />
            <p>
              <strong className="text-brand-charcoal">Publishing Rule:</strong> Reference blueprints
              demonstrate KELVYNT engineering architecture transparently. Named client engagements,
              logos, testimonials, and metrics publish strictly with client permission and evidence.
            </p>
          </div>

          <PortfolioGrid projects={projects} />

          <div className="rounded-3xl bg-brand-carbon p-8 text-center text-white sm:p-10">
            <h2 className="text-2xl font-extrabold text-white">Have a Project to Build?</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
              Discuss your web platform, commerce store, custom software, or AI automation scope
              with our team.
            </p>
            <div className="mt-6">
              <ButtonLink href="/contact?type=project" variant="primary" size="lg">
                Discuss a Project
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

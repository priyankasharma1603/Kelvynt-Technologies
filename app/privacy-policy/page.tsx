import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { getPublicPage } from '@/lib/cms/server-data';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export async function generateMetadata() {
  const page = await getPublicPage('privacy-policy');
  return buildPageMetadata({
    title: page?.seoTitle || 'Privacy Policy | KELVYNT Technologies',
    description:
      page?.metaDescription ||
      'Privacy notice explaining minimal enquiry data collection, server validation, and rights at KELVYNT Technologies.',
    path: '/privacy-policy',
  });
}

export default async function PrivacyPolicyPage() {
  const page = await getPublicPage('privacy-policy');

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ])}
      />
      <section className="relative overflow-hidden bg-brand-carbon pb-14 pt-28 text-white sm:pt-32">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />
        <div className="container-site relative z-10 max-w-4xl">
          <Badge tone="citrine">Legal &amp; Privacy</Badge>
          <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            {page?.heroHeadline || 'Privacy Policy'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {page?.heroSubheadline}
          </p>
        </div>
      </section>

      <section className="bg-brand-offwhite py-12 lg:py-16">
        <div className="container-site max-w-4xl space-y-6">
          {(page?.bodySections || []).map((section) => (
            <article
              key={section.heading}
              className="rounded-2xl border border-brand-border bg-white p-6 shadow-card sm:p-8"
            >
              <h2 className="text-lg font-extrabold text-brand-charcoal">{section.heading}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-brand-charcoal">
                {section.content}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

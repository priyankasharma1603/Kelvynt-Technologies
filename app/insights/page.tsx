import { Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { StaggerCard, StaggerGrid } from '@/components/motion/MotionPrimitives';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { getPublicInsights } from '@/lib/cms/server-data';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { formatDisplayDate } from '@/lib/utils';

export const metadata = buildPageMetadata({
  title: 'Insights & Technology Perspectives | KELVYNT Technologies',
  description:
    'Articles and practical perspectives on web engineering, AI automation guardrails, institutional partnerships, and Career Development.',
  path: '/insights',
});

export default async function InsightsListingPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const resolvedSearch = await searchParams;
  const activeCategory = resolvedSearch.category || 'All';
  const queryText = resolvedSearch.q || '';

  const [allInsights, filteredInsights] = await Promise.all([
    getPublicInsights(),
    getPublicInsights(activeCategory, queryText),
  ]);

  const categories = ['All', ...Array.from(new Set(allInsights.map((a) => a.category)))];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
        ])}
      />

      <section className="relative overflow-hidden bg-brand-carbon pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />
        <div className="container-site relative z-10">
          <Badge tone="citrine">Insights &amp; Editorial</Badge>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Engineering &amp; Career Development Perspectives
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Practical writing on dependable software delivery, guardrailed AI, campus
            collaborations, and realistic student career preparation.
          </p>
        </div>
      </section>

      <section className="bg-brand-offwhite py-14 lg:py-16">
        <div className="container-site space-y-8">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-brand-border bg-white p-5 shadow-sm lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2" role="navigation" aria-label="Article categories">
              {categories.map((cat) => {
                const params = new URLSearchParams();
                if (cat !== 'All') params.set('category', cat);
                if (queryText) params.set('q', queryText);
                const href = params.toString() ? `/insights?${params.toString()}` : '/insights';
                const active = activeCategory === cat;
                return (
                  <Link
                    key={cat}
                    href={href}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      active
                        ? 'bg-brand-charcoal text-brand-citrine'
                        : 'border border-brand-border bg-brand-offwhite text-brand-charcoal hover:border-brand-teal'
                    }`}
                  >
                    {cat}
                  </Link>
                );
              })}
            </div>

            <form action="/insights" method="get" className="flex items-center gap-2">
              {activeCategory !== 'All' && (
                <input type="hidden" name="category" value={activeCategory} />
              )}
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-slate" />
                <input
                  type="search"
                  name="q"
                  defaultValue={queryText}
                  aria-label="Search insights articles"
                  placeholder="Search articles..."
                  className="w-full rounded-lg border border-brand-border bg-brand-offwhite py-2 pl-9 pr-3 text-sm text-brand-charcoal"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-brand-citrine px-4 py-2 text-xs font-bold text-brand-carbon hover:bg-brand-citrine-hover"
              >
                Search
              </button>
            </form>
          </div>

          {filteredInsights.length === 0 ? (
            <div className="rounded-2xl border border-brand-border bg-white p-10 text-center">
              <p className="text-base font-bold text-brand-charcoal">
                No articles matched your current filter.
              </p>
              <Link
                href="/insights"
                className="mt-3 inline-block text-sm font-bold text-brand-teal-deep hover:underline"
              >
                Reset filters →
              </Link>
            </div>
          ) : (
            <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredInsights.map((article) => (
                <StaggerCard key={article.slug}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-brand-border bg-white shadow-card transition-shadow hover:shadow-card-hover">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="relative aspect-[16/9] w-full bg-brand-carbon"
                    >
                      <Image
                        src={article.coverImageUrl}
                        alt={article.coverImageAlt}
                        fill
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between text-xs text-brand-slate">
                          <span className="font-bold text-brand-teal-deep">{article.category}</span>
                          <span>{formatDisplayDate(article.publishedDate)}</span>
                        </div>
                        <h2 className="mt-2.5 text-lg font-extrabold text-brand-charcoal">
                          <Link
                            href={`/insights/${article.slug}`}
                            className="hover:text-brand-teal-deep"
                          >
                            {article.title}
                          </Link>
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                          {article.excerpt}
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-brand-border pt-4 text-xs">
                        <span className="text-brand-slate">{article.readingTime}</span>
                        <Link
                          href={`/insights/${article.slug}`}
                          className="font-bold text-brand-charcoal hover:text-brand-teal-deep"
                        >
                          Read Article →
                        </Link>
                      </div>
                    </div>
                  </article>
                </StaggerCard>
              ))}
            </StaggerGrid>
          )}
        </div>
      </section>
    </>
  );
}

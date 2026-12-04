import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ShareArticleButton } from '@/components/insights/ShareArticleButton';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { initialInsights } from '@/content/initial-data';
import { getPublicInsightBySlug } from '@/lib/cms/server-data';
import { articleJsonLd, breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { formatDisplayDate, getSiteUrl } from '@/lib/utils';

export const dynamicParams = true;

export async function generateStaticParams() {
  return initialInsights.map((art) => ({ slug: art.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getPublicInsightBySlug(slug);
  if (!result) {
    return buildPageMetadata({
      title: 'Article Not Found | KELVYNT Insights',
      description: 'Requested article not found.',
      path: `/insights/${slug}`,
      noIndex: true,
    });
  }
  const { article } = result;
  return buildPageMetadata({
    title: article.seoTitle,
    description: article.metaDescription,
    path: article.canonicalUrl || `/insights/${article.slug}`,
    ogImage: article.socialImageUrl || article.coverImageUrl,
    type: 'article',
    publishedTime: article.publishedDate,
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getPublicInsightBySlug(slug);
  if (!result) {
    notFound();
  }

  const { article, related } = result;
  const articleUrl = `${getSiteUrl()}/insights/${article.slug}`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
          { name: article.title, path: `/insights/${article.slug}` },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          title: article.title,
          description: article.metaDescription,
          slug: article.slug,
          authorName: article.authorName,
          publishedDate: article.publishedDate,
          imageUrl: article.coverImageUrl,
        })}
      />

      <article className="bg-brand-offwhite py-12 lg:py-16">
        <div className="container-site max-w-4xl space-y-8">
          <div className="space-y-4">
            <Link
              href="/insights"
              className="text-xs font-bold text-brand-teal-deep hover:underline"
            >
              ← Back to All Insights
            </Link>
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="teal">{article.category}</Badge>
              <span className="text-xs text-brand-slate">
                Published {formatDisplayDate(article.publishedDate)} • {article.readingTime}
              </span>
            </div>
            <h1 className="text-3xl font-extrabold leading-tight text-brand-charcoal sm:text-4xl lg:text-[42px]">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center justify-between gap-4 border-y border-brand-border py-4">
              <div>
                <p className="text-sm font-bold text-brand-charcoal">{article.authorName}</p>
                {article.authorRole && (
                  <p className="text-xs text-brand-slate">{article.authorRole}</p>
                )}
              </div>
              <ShareArticleButton title={article.title} url={articleUrl} />
            </div>
          </div>

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-brand-border bg-brand-carbon shadow-card">
            <Image
              src={article.coverImageUrl}
              alt={article.coverImageAlt}
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="space-y-5 rounded-3xl border border-brand-border bg-white p-7 shadow-card sm:p-10">
            <p className="text-base font-semibold leading-relaxed text-brand-charcoal sm:text-lg">
              {article.excerpt}
            </p>
            <hr className="border-brand-border" />
            {article.body.map((paragraph, index) => (
              <p key={index} className="text-base leading-relaxed text-brand-charcoal">
                {paragraph}
              </p>
            ))}

            {article.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 border-t border-brand-border pt-4">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-brand-cloud px-3 py-1 text-xs font-bold text-brand-charcoal"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {related.length > 0 && (
            <section className="space-y-4 pt-4">
              <h2 className="text-xl font-extrabold text-brand-charcoal">Related Articles</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/insights/${rel.slug}`}
                    className="rounded-2xl border border-brand-border bg-white p-5 transition-colors hover:border-brand-teal"
                  >
                    <p className="text-xs font-bold text-brand-teal-deep">{rel.category}</p>
                    <h3 className="mt-1.5 text-base font-bold text-brand-charcoal">{rel.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-brand-slate">{rel.excerpt}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-brand-carbon p-7 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-white">Want to Discuss These Topics?</h2>
              <p className="mt-1 text-xs text-slate-300">
                Connect with our engineering or Career Development teams via our enquiry page.
              </p>
            </div>
            <ButtonLink href="/contact" variant="primary">
              Contact KELVYNT
            </ButtonLink>
          </div>
        </div>
      </article>
    </>
  );
}

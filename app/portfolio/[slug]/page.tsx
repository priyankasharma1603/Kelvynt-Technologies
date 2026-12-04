import { CheckCircle2, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { initialPortfolioProjects } from '@/content/initial-data';
import { getPublicPortfolioBySlug } from '@/lib/cms/server-data';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const dynamicParams = true;

export async function generateStaticParams() {
  return initialPortfolioProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getPublicPortfolioBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: 'Case Study Not Found | KELVYNT Technologies',
      description: 'Requested portfolio entry not found.',
      path: `/portfolio/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: project.seoTitle,
    description: project.metaDescription,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getPublicPortfolioBySlug(slug);
  if (!project) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
          { name: project.title, path: `/portfolio/${project.slug}` },
        ])}
      />

      <section className="relative overflow-hidden bg-brand-carbon pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />
        <div className="container-site relative z-10">
          <Link href="/portfolio" className="text-xs font-semibold text-brand-teal hover:underline">
            ← Back to Portfolio
          </Link>
          <div className="mt-4 max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone={project.entryType === 'client_case_study' ? 'citrine' : 'dark-teal'}>
                {project.entryType === 'client_case_study'
                  ? 'Verified Client Case Study'
                  : 'Reference Architecture Blueprint'}
              </Badge>
              <span className="text-xs font-semibold text-slate-300">
                {project.category} • {project.industry}
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-white sm:text-4xl">{project.title}</h1>
            <p className="text-base leading-relaxed text-slate-300">{project.shortSummary}</p>

            {project.liveWebsiteAuthorized && project.liveWebsiteUrl && (
              <div className="pt-2">
                <a
                  href={project.liveWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-citrine px-5 py-2.5 text-sm font-bold text-brand-carbon hover:bg-brand-citrine-hover"
                >
                  Visit Authorized Live Website
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-brand-offwhite py-16">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {project.screenshots.map((shot) => (
              <figure
                key={shot.url}
                className="overflow-hidden rounded-2xl border border-brand-border bg-white shadow-card"
              >
                <div className="relative aspect-[16/10] w-full bg-brand-carbon">
                  <Image src={shot.url} alt={shot.alt} fill className="object-cover" />
                </div>
                {shot.caption && (
                  <figcaption className="border-t border-brand-border px-5 py-3 text-xs text-brand-slate">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}

            <div className="rounded-2xl border border-brand-border bg-white p-7 shadow-card">
              <h2 className="text-xl font-extrabold text-brand-charcoal">
                Challenge &amp; Objectives
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-charcoal">
                {project.challenge}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-brand-charcoal">
                {project.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-brand-border bg-white p-7 shadow-card">
              <h2 className="text-xl font-extrabold text-brand-charcoal">
                Solution &amp; Delivered Scope
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-charcoal">{project.solution}</p>
              <ul className="mt-4 space-y-2 text-sm text-brand-charcoal">
                {project.deliveredScope.map((scope) => (
                  <li key={scope} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                    <span>{scope}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.testimonial && project.testimonial.permissionVerified && (
              <blockquote className="rounded-2xl border border-brand-teal/40 bg-white p-7 shadow-card">
                <p className="text-base leading-relaxed text-brand-charcoal">
                  &ldquo;{project.testimonial.quote}&rdquo;
                </p>
                <footer className="mt-4 text-xs font-bold text-brand-slate">
                  {project.testimonial.author} — {project.testimonial.role}
                </footer>
              </blockquote>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
              <h2 className="text-base font-extrabold text-brand-charcoal">Project Metadata</h2>
              <dl className="mt-4 space-y-3 text-sm">
                {project.clientPermissionVerified && project.clientName && (
                  <div>
                    <dt className="text-xs font-semibold text-brand-slate">Client</dt>
                    <dd className="font-bold text-brand-charcoal">{project.clientName}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs font-semibold text-brand-slate">Status</dt>
                  <dd className="font-bold text-brand-charcoal">{project.projectStatus}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-brand-slate">Reference Date</dt>
                  <dd className="font-bold text-brand-charcoal">{project.completionDate}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-brand-slate">Technology Stack</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-brand-border bg-brand-offwhite px-2.5 py-1 text-xs font-bold text-brand-charcoal"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
              <h2 className="text-base font-extrabold text-brand-charcoal">
                {project.outcomesVerified ? 'Verified Outcomes' : 'Disclosure Note'}
              </h2>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-brand-slate">
                {project.measurableOutcomes.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-brand-carbon p-6 text-white">
              <h2 className="text-lg font-bold text-white">Build Something Similar?</h2>
              <p className="mt-2 text-xs text-slate-300">
                Discuss your requirements and scope with our team.
              </p>
              <div className="mt-5">
                <ButtonLink href="/contact?type=project" variant="primary" className="w-full">
                  Discuss a Project
                </ButtonLink>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

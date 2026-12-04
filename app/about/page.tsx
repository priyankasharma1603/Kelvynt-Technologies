import { CheckCircle2, Compass, Layers, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { ScrollReveal } from '@/components/motion/MotionPrimitives';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getPublicPage } from '@/lib/cms/server-data';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export async function generateMetadata() {
  const page = await getPublicPage('about');
  return buildPageMetadata({
    title: page?.seoTitle || 'About Us | KELVYNT Technologies',
    description:
      page?.metaDescription ||
      'Learn about KELVYNT Technologies, our startup mission, six-stage working approach, and dual focus on Technology Services and Career Development.',
    path: '/about',
  });
}

export default async function AboutPage() {
  const page = await getPublicPage('about');
  const approvedTeam = (page?.teamMembers || []).filter((m) => m.approvedForPublic);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])}
      />

      <section className="relative overflow-hidden bg-brand-carbon pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="animate-ribbon pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(212,223,85,0.14),rgba(43,191,154,0.12)_50%,transparent_75%)] blur-2xl"
        />
        <div className="container-site relative z-10">
          <Badge tone="dark-teal">About KELVYNT Technologies</Badge>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            {page?.heroHeadline || 'Intelligent Ideas. Practical Technology. Human Progress.'}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {page?.heroSubheadline}
          </p>
        </div>
      </section>

      <section className="bg-brand-offwhite py-16 lg:py-20">
        <div className="container-site grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {(page?.bodySections || []).map((section, idx) => (
              <ScrollReveal key={section.heading} delay={idx * 0.05}>
                <article className="rounded-2xl border border-brand-border bg-white p-7 shadow-card">
                  <h2 className="text-xl font-extrabold text-brand-charcoal sm:text-2xl">
                    {section.heading}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-brand-charcoal sm:text-base">
                    {section.content}
                  </p>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-charcoal"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </ScrollReveal>
            ))}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-teal-deep">
                Two Connected Verticals
              </p>
              <h2 className="mt-2 text-lg font-extrabold text-brand-charcoal">
                Client Engineering &amp; Career Development
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                We maintain a clear boundary between commercial client projects and public student
                Career Development programs.
              </p>
              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-brand-border bg-brand-offwhite p-4">
                  <div className="flex items-center gap-2 font-bold text-brand-charcoal">
                    <Layers className="h-4 w-4 text-brand-teal-deep" />
                    <span>Technology Services</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-slate">
                    Web, e-commerce, software, mobile apps, AI automation, UI/UX, and ongoing
                    support delivered under explicit project scope.
                  </p>
                </div>
                <div className="rounded-xl border border-brand-border bg-brand-offwhite p-4">
                  <div className="flex items-center gap-2 font-bold text-brand-charcoal">
                    <Compass className="h-4 w-4 text-brand-teal-deep" />
                    <span>Career Development</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-slate">
                    Technical learning core + career-readiness modules at accessible startup fees.
                    No student accounts or academic PII stored on the corporate site.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-2.5">
                <ButtonLink href="/services" variant="charcoal">
                  Explore Tech Solutions
                </ButtonLink>
                <ButtonLink href="/career-development" variant="primary">
                  Explore Career Development
                </ButtonLink>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-dark-border bg-brand-carbon p-6 text-white">
              <ShieldCheck className="h-6 w-6 text-brand-citrine" />
              <h3 className="mt-3 text-lg font-bold text-white">Governance &amp; Accuracy</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Team profiles, client names, logos, and measurable outcomes appear on this website
                strictly after formal approval—never as fabricated placeholders.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-brand-border bg-white py-16">
        <div className="container-site">
          {approvedTeam.length > 0 ? (
            <>
              <SectionHeading
                eyebrow="Leadership & Team"
                title="Approved Team Profiles"
                description="Verified team profiles at KELVYNT Technologies."
              />
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {approvedTeam.map((member) => (
                  <div
                    key={member.id}
                    className="rounded-2xl border border-brand-border bg-brand-offwhite p-6"
                  >
                    {member.photoUrl && (
                      <div className="relative mb-4 aspect-square w-20 overflow-hidden rounded-xl border border-brand-border">
                        <Image
                          src={member.photoUrl}
                          alt={member.photoAlt || member.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <h3 className="text-lg font-bold text-brand-charcoal">{member.name}</h3>
                    <p className="text-xs font-semibold text-brand-teal-deep">{member.role}</p>
                    <p className="mt-2 text-sm text-brand-slate">{member.bio}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-3xl border border-brand-border bg-brand-offwhite p-8">
              <SectionHeading
                eyebrow="Capabilities & Structure"
                title="Core Engineering & Training Functions"
                description="Individual leadership biographies and photographs appear once formally approved for publication. Our startup delivery operates across four focused capabilities."
              />
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    title: 'Web & Software Engineering',
                    desc: 'Next.js, TypeScript, Express.js, MongoDB, and custom business integrations.',
                  },
                  {
                    title: 'UI/UX & Motion Systems',
                    desc: 'Information architecture, accessible contrast, design tokens, and Framer Motion.',
                  },
                  {
                    title: 'AI & Process Automation',
                    desc: 'Schema-validated triage pipelines, webhook workflows, and deterministic fallbacks.',
                  },
                  {
                    title: 'Career Development Facilitation',
                    desc: '6 core technical tracks paired with 8 practical career-readiness modules.',
                  },
                ].map((practice) => (
                  <div
                    key={practice.title}
                    className="rounded-xl border border-brand-border bg-white p-5"
                  >
                    <h3 className="text-base font-bold text-brand-charcoal">{practice.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-brand-slate">{practice.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

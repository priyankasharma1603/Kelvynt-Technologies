import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Globe,
  PenTool,
  TrendingUp,
} from 'lucide-react';
import Link from 'next/link';
import { KelvyntLogo } from '@/components/brand/KelvyntLogo';
import { HeroCanvas } from '@/components/hero/HeroCanvas';
import { HeroOrbitalVisual } from '@/components/hero/HeroOrbitalVisual';
import { ScrollReveal, StaggerCard, StaggerGrid } from '@/components/motion/MotionPrimitives';
import { ButtonLink } from '@/components/ui/Button';
import { getPublicSettings } from '@/lib/cms/server-data';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata() {
  const settings = await getPublicSettings();
  return buildPageMetadata({
    title: `Web Development, Custom Software & AI Automation | ${settings.companyName}`,
    description:
      'Full-stack web development, custom software, AI automation, UI/UX design & practical tech career development programs for businesses, startups & colleges.',
    keywords: [
      'web development services',
      'custom software development company',
      'AI automation solutions',
      'Next.js web engineering',
      'UI/UX product design',
      'career development program',
    ],
    path: '/',
  });
}

const FEATURED_ROWS = [
  {
    num: '01',
    title: 'Web & Software',
    desc: 'Corporate websites, portals, custom software, and CRM/ERP integrations.',
    href: '/services/web-development',
    icon: Globe,
  },
  {
    num: '02',
    title: 'AI & Automation',
    desc: 'Practical AI integrations, workflow automation, and human-reviewed triage.',
    href: '/services/ai-automation',
    icon: Bot,
  },
  {
    num: '03',
    title: 'Product Design',
    desc: 'User research, information architecture, wireframes, and scalable UI/UX systems.',
    href: '/services/ui-ux-design',
    icon: PenTool,
  },
  {
    num: '04',
    title: 'Digital Growth',
    desc: 'Technical SEO foundations, analytics, conversion clarity, and Core Web Vitals.',
    href: '/services/digital-growth',
    icon: TrendingUp,
  },
];

const JOURNEY_STEPS = [
  {
    num: '01',
    title: 'Map your direction',
    desc: 'Explore roles, strengths and realistic pathways.',
  },
  {
    num: '02',
    title: 'Build foundations',
    desc: 'Learn the core tools and concepts in your chosen track.',
  },
  {
    num: '03',
    title: 'Practice by doing',
    desc: 'Complete guided labs and build a practical mini project.',
  },
  {
    num: '04',
    title: 'Present your work',
    desc: 'Shape your portfolio, résumé and project story.',
  },
  {
    num: '05',
    title: 'Prepare for next',
    desc: 'Practice interviews and leave with a clear learning roadmap.',
  },
];

const TRACK_CARDS = [
  {
    num: '01',
    code: 'WEB',
    title: 'Web Development',
    tags: 'React · Next.js · Git',
    href: '/career-development',
  },
  {
    num: '02',
    code: 'AI',
    title: 'AI & Automation',
    tags: 'AI tools · APIs · Workflows',
    href: '/career-development',
  },
  {
    num: '03',
    code: 'UX',
    title: 'UI/UX Design',
    tags: 'Research · Figma · Prototypes',
    href: '/career-development',
  },
  {
    num: '04',
    code: 'PY',
    title: 'Python & Data',
    tags: 'Python · Analysis · Visuals',
    href: '/career-development',
  },
];

export default async function HomePage() {
  return (
    <>
      {/* 1. DARK HERO SECTION (Manrope Display 64px / 0.98) */}
      <section className="relative overflow-hidden bg-brand-carbon text-white">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="animate-ribbon pointer-events-none absolute -bottom-24 -right-16 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(212,223,85,0.18),rgba(43,191,154,0.15)_48%,transparent_72%)] blur-2xl"
        />
        <HeroCanvas />

        <div className="container-site relative z-10 pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Editorial Headline */}
            <div className="space-y-6 lg:col-span-7">
              <ScrollReveal delay={0.02} y={10}>
                <p className="inline-block border-y border-brand-dark-border py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                  Technology Services • Career Development
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.08} y={14}>
                <h1 className="text-5xl font-medium leading-[0.98] tracking-[-0.035em] text-white sm:text-6xl lg:text-[64px]">
                  We build technology.{' '}
                  <span className="block text-brand-slate">We help people build</span>
                  <span className="block text-white">their future.</span>
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={0.14} y={14}>
                <p className="max-w-xl text-[15px] leading-[1.6] text-slate-300">
                  Practical digital solutions for ambitious businesses. Career pathways that turn
                  curiosity into real-world capability.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.2} y={14}>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <ButtonLink href="/contact?type=project" variant="primary" size="lg">
                    Discuss a project
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </ButtonLink>
                  <ButtonLink href="/programs" variant="outline-dark" size="lg">
                    Explore career programs
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </ButtonLink>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Animated Orbital Ring + Floating Cards */}
            <div className="lg:col-span-5">
              <HeroOrbitalVisual />
            </div>
          </div>

          {/* Bottom Capability Ticker Strip */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-brand-dark-border pt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-slate">
            <span>AI Automation</span>
            <span className="text-brand-teal">•</span>
            <span>Product Design</span>
            <span className="text-brand-teal">•</span>
            <span>Career Pathways</span>
            <span className="text-brand-teal">•</span>
            <span>College Programs</span>
          </div>
        </div>
      </section>

      {/* 2. LIGHT SECTION: 01 ONE MISSION. TWO WAYS FORWARD. */}
      <section className="bg-brand-offwhite py-16 lg:py-24">
        <div className="container-site space-y-12">
          <div className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-slate">
            <span>01</span>
            <span className="text-brand-charcoal">One Mission. Two Ways Forward.</span>
            <span className="h-px flex-1 bg-brand-border" />
          </div>

          <ScrollReveal>
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-brand-charcoal sm:text-5xl lg:text-[54px]">
                  Progress happens when{' '}
                  <span className="text-brand-slate">technology and potential</span> move together.
                </h2>
              </div>
              <div className="space-y-4 lg:col-span-5">
                <p className="text-[15px] leading-[1.6] text-brand-slate">
                  KELVYNT works at the intersection of intelligent digital delivery and human
                  development—helping organisations build what&rsquo;s next while helping learners
                  prepare for it.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border-b border-brand-charcoal pb-1 text-xs font-bold text-brand-charcoal hover:text-brand-teal-deep"
                >
                  How we work <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Split Dark + Light Showcase Cards */}
          <div className="grid overflow-hidden border border-brand-border lg:grid-cols-2">
            {/* Left Dark Card */}
            <div className="flex flex-col justify-between bg-brand-carbon p-8 text-white sm:p-12">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-brand-slate">
                <span>For Business</span>
                <span>01</span>
              </div>

              {/* 3 Overlapping Diamonds */}
              <div className="my-14 flex items-center justify-center">
                <div className="relative flex items-center">
                  <div className="h-20 w-20 rotate-45 border border-brand-dark-border" />
                  <div className="-ml-8 h-20 w-20 rotate-45 border border-brand-teal" />
                  <div className="-ml-8 h-20 w-20 rotate-45 border border-brand-citrine" />
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-medium leading-tight tracking-tight text-white sm:text-3xl">
                  Technology that solves the right problem.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-slate">
                  Strategy, product design and engineering for businesses ready to modernise,
                  automate and grow.
                </p>
                <Link
                  href="/services"
                  className="mt-6 inline-flex items-center gap-1.5 border-b border-white/40 pb-1 text-xs font-bold text-white hover:border-brand-citrine hover:text-brand-citrine"
                >
                  Explore solutions <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Light Card */}
            <div className="flex flex-col justify-between bg-brand-cloud p-8 text-brand-charcoal sm:p-12">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-brand-slate">
                <span>For Learners &amp; Colleges</span>
                <span>02</span>
              </div>

              {/* Connected Node Line */}
              <div className="my-14 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-brand-border" />
                <span className="h-7 w-7 rounded-full border border-brand-slate/60" />
                <span className="h-7 w-7 rounded-full bg-brand-citrine" />
                <span className="h-7 w-7 rounded-full bg-brand-teal" />
                <span className="h-7 w-7 rounded-full border border-brand-slate/60" />
                <span className="h-px w-10 bg-brand-border" />
              </div>

              <div>
                <h3 className="text-2xl font-medium leading-tight tracking-tight text-brand-charcoal sm:text-3xl">
                  Direction becomes momentum.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-slate">
                  Guided technical tracks, practical projects and career readiness for students and
                  fresh graduates.
                </p>
                <Link
                  href="/career-development"
                  className="mt-6 inline-flex items-center gap-1.5 border-b border-brand-charcoal/40 pb-1 text-xs font-bold text-brand-charcoal hover:border-brand-teal-deep hover:text-brand-teal-deep"
                >
                  Explore programs <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DARK SECTION: Built with Intent + 4 Service Rows + Useful Beats Complex */}
      <section className="border-y border-brand-dark-border bg-brand-carbon py-16 text-white lg:py-24">
        <div className="container-site space-y-12">
          <ScrollReveal>
            <div className="grid items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-teal">
                  02 • Technology Services
                </p>
                <h2 className="mt-3 text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl">
                  Built with intent.{' '}
                  <span className="block text-brand-citrine">Engineered to perform.</span>
                </h2>
              </div>
              <p className="text-[15px] leading-[1.6] text-slate-300 lg:col-span-5">
                Every service line is scoped around real deliverables, clear exclusions, and a
                lean six-stage workflow from discovery to support.
              </p>
            </div>
          </ScrollReveal>

          <div className="divide-y divide-brand-dark-border border-y border-brand-dark-border">
            {FEATURED_ROWS.map((row) => {
              const Icon = row.icon;
              return (
                <Link
                  key={row.num}
                  href={row.href}
                  className="group flex items-center justify-between gap-4 py-6 transition-colors hover:bg-white/[0.03] sm:px-4"
                >
                  <div className="flex items-center gap-5 sm:gap-8">
                    <span className="font-mono text-xs font-bold text-brand-slate">{row.num}</span>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-dark-border bg-brand-charcoal text-brand-citrine transition-colors group-hover:border-brand-teal">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-white transition-colors group-hover:text-brand-citrine sm:text-xl">
                        {row.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">{row.desc}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-brand-slate transition-transform group-hover:translate-x-1 group-hover:text-brand-citrine" />
                </Link>
              );
            })}
          </div>

          <div className="grid items-center gap-8 pt-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-brand-dark-border bg-brand-charcoal p-6 font-mono text-xs lg:col-span-6">
              <div className="mb-3 flex items-center justify-between border-b border-brand-dark-border pb-2 text-[11px] text-brand-slate">
                <span>kelvynt.delivery_lifecycle</span>
                <span className="text-brand-teal">6 stages</span>
              </div>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-citrine" />
                  <span>01. Understand &amp; Plan — Scope, non-goals &amp; architecture</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-teal" />
                  <span>02. Design &amp; Build — Next.js, TypeScript, Express &amp; MongoDB</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-citrine" />
                  <span>03. Test &amp; Support — Validation, SEO, security &amp; maintenance</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3 lg:col-span-6 lg:pl-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-teal">
                Engineering Principle
              </p>
              <h3 className="text-3xl font-medium tracking-tight text-white">
                Useful beats unnecessarily complex.
              </h3>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-citrine hover:underline"
              >
                View All 8 Technology Services <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LIGHT SECTION: 03 CAREER DEVELOPMENT */}
      <section className="bg-brand-offwhite py-16 lg:py-24">
        <div className="container-site space-y-14">
          <div className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-slate">
            <span>03</span>
            <span className="text-brand-charcoal">Career Development</span>
            <span className="h-px flex-1 bg-brand-border" />
          </div>

          <ScrollReveal>
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-slate">
                  From Confusion to Capability
                </p>
                <h2 className="mt-3 text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-brand-charcoal sm:text-5xl lg:text-[54px]">
                  Don&rsquo;t just learn tools.{' '}
                  <span className="block text-brand-slate">Learn where they can take you.</span>
                </h2>
              </div>
              <p className="text-[15px] leading-[1.6] text-brand-slate lg:col-span-5">
                Choose a technical track, build something real, learn to present your work and
                leave with a practical next-step roadmap.
              </p>
            </div>
          </ScrollReveal>

          {/* Embedded Dark Orbital Card */}
          <div className="grid overflow-hidden border border-brand-dark-border bg-brand-carbon text-white shadow-2xl lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-brand-dark-border p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div className="flex flex-1 items-center justify-center py-6">
                <div className="relative flex h-60 w-60 items-center justify-center rounded-full border border-brand-dark-border">
                  <div className="absolute inset-6 rounded-full border border-dashed border-brand-teal/35" />
                  <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border border-brand-citrine/70 bg-brand-charcoal/80 text-center">
                    <KelvyntLogo variant="monogram" className="h-8 w-8" />
                    <span className="mt-1.5 text-[8px] font-bold uppercase tracking-widest text-brand-citrine">
                      Your Next Step
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-slate">
                Learn With Direction
              </p>
            </div>

            <div className="divide-y divide-brand-dark-border p-6 sm:p-10 lg:col-span-7">
              {JOURNEY_STEPS.map((step) => (
                <div key={step.num} className="flex items-start gap-5 py-4 first:pt-1 last:pb-1">
                  <span className="mt-1 font-mono text-[11px] font-bold text-brand-citrine">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-base font-medium text-white">{step.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-brand-slate">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Choose a track. Create an outcome. */}
          <div className="space-y-8 pt-4">
            <div className="grid items-end gap-6 lg:grid-cols-12">
              <h3 className="text-3xl font-medium leading-[1.06] tracking-[-0.03em] text-brand-charcoal sm:text-4xl lg:col-span-7">
                Choose a track. <span className="block">Create an outcome.</span>
              </h3>
              <p className="text-xs leading-relaxed text-brand-slate lg:col-span-5">
                Practical foundations designed for college schedules and early career goals.
              </p>
            </div>

            <StaggerGrid className="grid border border-brand-border bg-white sm:grid-cols-2 lg:grid-cols-4">
              {TRACK_CARDS.map((card) => (
                <StaggerCard key={card.num}>
                  <Link
                    href={card.href}
                    className="group flex h-full flex-col justify-between border-b border-brand-border p-6 transition-colors hover:bg-brand-cloud sm:border-r lg:border-b-0"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-border font-mono text-[10px] font-bold text-brand-charcoal">
                        {card.code}
                      </span>
                      <span className="font-mono text-[10px] text-brand-slate">{card.num}</span>
                    </div>
                    <div className="mt-12">
                      <h4 className="text-base font-medium text-brand-charcoal group-hover:text-brand-teal-deep">
                        {card.title}
                      </h4>
                      <p className="mt-1 text-[11px] text-brand-slate">{card.tags}</p>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <ArrowUpRight className="h-4 w-4 text-brand-charcoal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 5. LIGHT BAND: Bring practical technology closer to the classroom */}
      <section className="border-t border-brand-border bg-brand-cloud py-16 lg:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-slate">
              For Colleges &amp; Institutions
            </p>
            <h2 className="text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-brand-charcoal sm:text-5xl">
              Bring practical technology{' '}
              <span className="text-brand-slate">closer to the classroom.</span>
            </h2>
            <p className="max-w-lg text-[15px] leading-[1.6] text-brand-slate">
              Co-created workshops, technical cohorts and career-development experiences shaped
              around your students and academic calendar.
            </p>
            <div className="pt-2">
              <ButtonLink href="/for-colleges" variant="charcoal" size="lg">
                Partner with KELVYNT
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-6">
            <div className="relative p-6">
              {/* Tilted Citrine backing */}
              <div
                aria-hidden="true"
                className="absolute inset-8 rotate-2 rounded-sm bg-brand-citrine"
              />
              {/* Tilted Dark Card */}
              <div className="relative w-full max-w-sm -rotate-2 bg-brand-carbon p-7 text-white shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-brand-slate">
                    College Partnership
                  </span>
                </div>
                <div className="mt-8 flex h-24 items-end gap-2.5">
                  <div className="h-6 flex-1 bg-brand-charcoal" />
                  <div className="h-10 flex-1 bg-brand-charcoal" />
                  <div className="h-16 flex-1 bg-brand-teal" />
                  <div className="h-12 flex-1 bg-brand-charcoal" />
                  <div className="h-20 flex-1 bg-brand-citrine" />
                </div>
                <p className="mt-5 text-xs font-medium text-white">
                  Ideas → skills → outcomes
                </p>
              </div>
              {/* Floating Teal Badge */}
              <div className="absolute right-2 top-2 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-brand-teal text-center text-[8px] font-extrabold uppercase leading-tight text-brand-carbon shadow-lg">
                <span>Cohort</span>
                <span>Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DARK CTA SECTION */}
      <section className="relative overflow-hidden bg-brand-carbon py-16 text-white lg:py-24">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="container-site relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-slate">
              Start a Conversation
            </p>
            <h2 className="text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px]">
              Building a product?{' '}
              <span className="block text-brand-slate">Planning your next move?</span>
              <span className="block text-brand-citrine">Let&rsquo;s make it real.</span>
            </h2>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <ButtonLink href="/contact?type=project" variant="primary" size="lg">
                Discuss a project
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/programs" variant="outline-dark" size="lg">
                Enquire about programs
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          <div className="hidden justify-end lg:col-span-4 lg:flex" aria-hidden="true">
            <KelvyntLogo variant="monogram" className="h-48 w-48 opacity-20" />
          </div>
        </div>
      </section>
    </>
  );
}

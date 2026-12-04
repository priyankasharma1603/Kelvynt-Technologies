'use client';

import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { KelvyntLogo } from '@/components/brand/KelvyntLogo';
import { ButtonLink } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import type { ServiceDTO, SiteSettingsDTO } from '@/types';

interface HeaderProps {
  settings: SiteSettingsDTO;
  services: ServiceDTO[];
}

export function Header({ settings, services }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const isLightTopPage = pathname?.startsWith('/insights/') ?? false;
  const enabledNav = (settings.navigationLinks || []).filter((link) => link.enabled);
  const utilityPaths = new Set(['/for-colleges', '/insights', '/contact']);
  const primaryNav = enabledNav.filter((item) => !utilityPaths.has(item.href));
  const portalUrl = settings.formOptions?.futureStudentPortalUrl?.trim();

  return (
    <header
      className={cn(
        'z-40 w-full text-white transition-colors duration-300',
        isLightTopPage
          ? 'sticky top-0 bg-brand-carbon/95 backdrop-blur-md border-b border-brand-dark-border'
          : scrolled
            ? 'fixed inset-x-0 top-0 bg-brand-carbon/85 backdrop-blur-md border-b border-brand-dark-border/60'
            : 'fixed inset-x-0 top-0 bg-transparent'
      )}
    >
      {/* Top announcement & tagline strip */}
      <div
        className={cn(
          'hidden border-b text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-slate transition-colors duration-300 lg:block',
          scrolled ? 'border-brand-dark-border/80' : 'border-white/10 bg-transparent'
        )}
      >
        <div className="container-site flex h-8 items-center justify-between">
          <p className="flex items-center gap-2 text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-citrine" />
            Now Enrolling: Career Development Cohort
          </p>
          <p className="text-brand-slate">{settings.tagline}</p>
          <div className="flex items-center gap-4">
            <Link
              href="/programs"
              className="inline-flex items-center gap-1 text-brand-citrine hover:underline"
            >
              View Program <ArrowRight className="h-3 w-3" />
            </Link>
            {portalUrl && (
              <a
                href={portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-teal hover:underline"
              >
                Student Portal
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Floating Rounded Pill-Bordered Navbar */}
      <div className="container-site py-2.5">
        <div
          className={cn(
            'flex h-14 items-center justify-between gap-4 rounded-2xl border px-4 transition-all duration-300 sm:px-5',
            scrolled
              ? 'border-brand-dark-border bg-brand-charcoal/90 shadow-lg'
              : 'border-white/10 bg-white/[0.03] backdrop-blur-[2px]'
          )}
        >
          <Link
            href="/"
            className="flex shrink-0 items-center focus-visible:rounded-md"
            aria-label="KELVYNT Technologies Home"
          >
            <KelvyntLogo variant="dark-surface" className="h-8 sm:h-9" priority />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {primaryNav.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname?.startsWith(`${item.href}/`);

              if (item.href === '/services') {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                          active
                            ? 'bg-white/10 font-semibold text-brand-citrine'
                            : 'text-slate-200 hover:bg-white/5 hover:text-white'
                        )}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={servicesOpen}
                        aria-label="Toggle Tech Solutions menu"
                        onClick={() => setServicesOpen((prev) => !prev)}
                        className="rounded p-1 text-slate-400 hover:text-brand-citrine"
                      >
                        <ChevronDown className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {servicesOpen && (
                      <div className="absolute left-0 top-full w-80 pt-2">
                        <div className="rounded-2xl border border-brand-dark-border bg-brand-charcoal p-3 shadow-2xl">
                          <p className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-teal">
                            Technology Services
                          </p>
                          <div className="mt-1 grid gap-0.5">
                            {services.map((svc) => (
                              <Link
                                key={svc.slug}
                                href={`/services/${svc.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="rounded-lg px-2.5 py-2 text-sm text-slate-200 transition-colors hover:bg-white/5 hover:text-brand-citrine"
                              >
                                <span className="block font-semibold">{svc.title}</span>
                                <span className="line-clamp-1 text-xs text-brand-slate">
                                  {svc.shortSummary}
                                </span>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-2 border-t border-brand-dark-border pt-2">
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-semibold text-brand-citrine hover:bg-white/5"
                            >
                              View all Technology Services
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                    active
                      ? 'bg-white/10 font-semibold text-brand-citrine'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/for-colleges"
              className={cn(
                'whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                pathname === '/for-colleges'
                  ? 'bg-white/10 font-semibold text-brand-citrine'
                  : 'text-slate-200 hover:bg-white/5 hover:text-white'
              )}
            >
              For Colleges
            </Link>
            <Link
              href="/insights"
              className={cn(
                'whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                pathname?.startsWith('/insights')
                  ? 'bg-white/10 font-semibold text-brand-citrine'
                  : 'text-slate-200 hover:bg-white/5 hover:text-white'
              )}
            >
              Insights
            </Link>
          </nav>

          {/* Right Pill CTA */}
          <div className="hidden items-center gap-2 lg:flex">
            <ButtonLink href="/contact" variant="outline-dark" size="sm">
              Let&rsquo;s talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </ButtonLink>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-brand-dark-border p-2 text-white lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-brand-dark-border bg-brand-charcoal px-4 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="grid gap-1">
            {enabledNav.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'rounded-lg px-3 py-2.5 text-sm font-medium',
                    active
                      ? 'bg-white/10 font-semibold text-brand-citrine'
                      : 'text-slate-200 hover:bg-white/5'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 grid gap-2.5 border-t border-brand-dark-border pt-4 sm:grid-cols-2">
            <ButtonLink
              href="/contact?type=project"
              variant="primary"
              onClick={() => setMobileOpen(false)}
            >
              Discuss a Project
            </ButtonLink>
            <ButtonLink
              href="/programs"
              variant="outline-dark"
              onClick={() => setMobileOpen(false)}
            >
              Explore Career Programs
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}

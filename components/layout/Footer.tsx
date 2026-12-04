'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { KelvyntLogo } from '@/components/brand/KelvyntLogo';
import type { ProgramDTO, ServiceDTO, SiteSettingsDTO } from '@/types';

interface FooterProps {
  settings: SiteSettingsDTO;
  services: ServiceDTO[];
  programs: ProgramDTO[];
}

export function Footer({ settings, services, programs }: FooterProps) {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const { contactInfo } = settings;
  const hasExplicitContact =
    Boolean(contactInfo.publicEmail) ||
    Boolean(contactInfo.publicPhone) ||
    Boolean(contactInfo.publicWhatsApp) ||
    Boolean(contactInfo.businessAddress) ||
    Boolean(contactInfo.serviceArea);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-dark-border bg-brand-carbon text-slate-300">
      <div className="container-site py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="inline-block">
              <KelvyntLogo variant="dark-surface" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-brand-slate">
              {settings.brandNarrative}
            </p>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-citrine">
              {settings.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Company</h3>
            <ul className="space-y-2 text-sm">
              {(settings.footerQuickLinks || [])
                .filter((l) => l.enabled)
                .map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-300 transition-colors hover:text-brand-citrine"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              <li>
                <Link
                  href="/portfolio"
                  className="text-slate-300 transition-colors hover:text-brand-citrine"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/programs"
                  className="text-slate-300 transition-colors hover:text-brand-citrine"
                >
                  Programs
                </Link>
              </li>
            </ul>
          </div>

          {/* Technology Services */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Technology Services
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {services.slice(0, 8).map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="text-slate-300 transition-colors hover:text-brand-teal"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs & Contact */}
          <div className="space-y-6 lg:col-span-3">
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Career Development
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/career-development"
                    className="text-slate-300 transition-colors hover:text-brand-teal"
                  >
                    Program Overview &amp; Tracks
                  </Link>
                </li>
                {programs.slice(0, 3).map((prog) => (
                  <li key={prog.slug}>
                    <Link
                      href={`/programs/${prog.slug}`}
                      className="text-slate-300 transition-colors hover:text-brand-teal"
                    >
                      {prog.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 border-t border-brand-dark-border pt-5 text-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Corporate Contact
              </h3>
              {hasExplicitContact ? (
                <div className="space-y-1.5 text-slate-300">
                  {contactInfo.publicEmail && (
                    <p>
                      Email:{' '}
                      <a
                        href={`mailto:${contactInfo.publicEmail}`}
                        className="text-brand-teal hover:underline"
                      >
                        {contactInfo.publicEmail}
                      </a>
                    </p>
                  )}
                  {contactInfo.publicPhone && <p>Phone: {contactInfo.publicPhone}</p>}
                  {contactInfo.publicWhatsApp && <p>WhatsApp: {contactInfo.publicWhatsApp}</p>}
                  {contactInfo.businessAddress && <p>{contactInfo.businessAddress}</p>}
                  {contactInfo.serviceArea && <p>Service Area: {contactInfo.serviceArea}</p>}
                  {contactInfo.operatingHours && <p>Hours: {contactInfo.operatingHours}</p>}
                </div>
              ) : (
                <p className="text-xs leading-relaxed text-brand-slate">
                  Verified company contact details appear once confirmed. Reach any department
                  immediately via our{' '}
                  <Link href="/contact" className="font-semibold text-brand-citrine hover:underline">
                    verified enquiry desk
                  </Link>
                  .
                </p>
              )}

              {contactInfo.socialLinks && contactInfo.socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-1">
                  {contactInfo.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-brand-teal hover:underline"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-brand-dark-border pt-6 text-xs text-brand-slate sm:flex-row sm:items-center">
          <p>&copy; {currentYear} {settings.companyName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/admin" className="hover:text-white">
              Corporate Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

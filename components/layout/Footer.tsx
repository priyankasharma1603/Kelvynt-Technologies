'use client';

import { Instagram, Linkedin, Mail, Phone } from 'lucide-react';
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
  const displayEmail = contactInfo.publicEmail || 'kelvynt.official@gmail.com';
  const displayPhone = contactInfo.publicPhone || '+91 6396869609';
  const socialLinks =
    contactInfo.socialLinks && contactInfo.socialLinks.length > 0
      ? contactInfo.socialLinks
      : [
          {
            label: 'LinkedIn',
            url: 'https://www.linkedin.com/company/kelvynt-technology/',
          },
          {
            label: 'Instagram',
            url: 'https://www.instagram.com/we_are_kelvynt?jplx=MTc2aXZtcHdpYjJkdw==',
          },
        ];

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

            <div className="space-y-3 border-t border-brand-dark-border pt-5 text-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Corporate Contact
              </h3>
              <div className="space-y-2 text-slate-300">
                <p>
                  <a
                    href={`mailto:${displayEmail}`}
                    className="inline-flex items-center gap-2 text-brand-teal transition-colors hover:text-brand-citrine hover:underline"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{displayEmail}</span>
                  </a>
                </p>
                <p>
                  <a
                    href={`tel:${displayPhone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 text-slate-200 transition-colors hover:text-brand-citrine hover:underline"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-brand-teal" aria-hidden="true" />
                    <span>{displayPhone}</span>
                  </a>
                </p>
                {contactInfo.publicWhatsApp && <p>WhatsApp: {contactInfo.publicWhatsApp}</p>}
                {contactInfo.businessAddress && <p>{contactInfo.businessAddress}</p>}
                {contactInfo.serviceArea && <p>Service Area: {contactInfo.serviceArea}</p>}
                {contactInfo.operatingHours && <p>Hours: {contactInfo.operatingHours}</p>}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {socialLinks.map((social) => {
                  const lower = social.label.toLowerCase();
                  const Icon = lower.includes('linkedin')
                    ? Linkedin
                    : lower.includes('instagram')
                      ? Instagram
                      : null;
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-brand-dark-border bg-brand-charcoal/60 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-brand-teal hover:text-brand-teal"
                    >
                      {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>{social.label}</span>
                    </a>
                  );
                })}
              </div>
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

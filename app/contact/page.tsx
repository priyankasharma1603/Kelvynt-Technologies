import { Clock, Globe, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { ContactTabs } from '@/components/forms/ContactTabs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { getPublicPrograms, getPublicSettings } from '@/lib/cms/server-data';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact Us | KELVYNT Technologies',
  description:
    'Contact KELVYNT Technologies for web, software, and AI project proposals, Career Development program enquiries, college collaborations, or general messages.',
  path: '/contact',
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; service?: string; program?: string }>;
}) {
  const [resolvedParams, settings, programs] = await Promise.all([
    searchParams,
    getPublicSettings(),
    getPublicPrograms(),
  ]);

  const tabParam = resolvedParams.type;
  const initialTab =
    tabParam === 'general' || tabParam === 'program' || tabParam === 'college'
      ? tabParam
      : 'project';

  const { contactInfo } = settings;
  const hasPublishedContact =
    Boolean(contactInfo.publicEmail) ||
    Boolean(contactInfo.publicPhone) ||
    Boolean(contactInfo.publicWhatsApp) ||
    Boolean(contactInfo.businessAddress) ||
    Boolean(contactInfo.serviceArea) ||
    Boolean(contactInfo.operatingHours);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ])}
      />

      <section className="relative overflow-hidden bg-brand-carbon pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />
        <div className="container-site relative z-10">
          <Badge tone="citrine">Corporate Contact &amp; Enquiry Desk</Badge>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Connect With the KELVYNT Team
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Choose the enquiry workflow matching your request so our engineering, partnerships, or
            Career Development coordinators can respond promptly.
          </p>
        </div>
      </section>

      <section className="bg-brand-offwhite py-14 lg:py-16">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ContactTabs
              settings={settings}
              programs={programs}
              initialTab={initialTab}
              initialService={resolvedParams.service}
              initialProgram={resolvedParams.program}
            />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
              <h2 className="text-lg font-extrabold text-brand-charcoal">
                Verified Contact Channels
              </h2>
              {hasPublishedContact ? (
                <div className="mt-4 space-y-3.5 text-sm text-brand-charcoal">
                  {contactInfo.publicEmail && (
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                      <div>
                        <p className="text-xs font-semibold text-brand-slate">Official Email</p>
                        <a
                          href={`mailto:${contactInfo.publicEmail}`}
                          className="font-bold text-brand-charcoal hover:text-brand-teal-deep"
                        >
                          {contactInfo.publicEmail}
                        </a>
                      </div>
                    </div>
                  )}
                  {contactInfo.publicPhone && (
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                      <div>
                        <p className="text-xs font-semibold text-brand-slate">Phone</p>
                        <p className="font-bold text-brand-charcoal">{contactInfo.publicPhone}</p>
                      </div>
                    </div>
                  )}
                  {contactInfo.publicWhatsApp && (
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                      <div>
                        <p className="text-xs font-semibold text-brand-slate">WhatsApp</p>
                        <p className="font-bold text-brand-charcoal">
                          {contactInfo.publicWhatsApp}
                        </p>
                      </div>
                    </div>
                  )}
                  {contactInfo.businessAddress && (
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                      <div>
                        <p className="text-xs font-semibold text-brand-slate">Office Address</p>
                        <p className="text-brand-charcoal">{contactInfo.businessAddress}</p>
                      </div>
                    </div>
                  )}
                  {contactInfo.serviceArea && (
                    <div className="flex items-start gap-3">
                      <Globe className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                      <div>
                        <p className="text-xs font-semibold text-brand-slate">Service Area</p>
                        <p className="text-brand-charcoal">{contactInfo.serviceArea}</p>
                      </div>
                    </div>
                  )}
                  {contactInfo.operatingHours && (
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
                      <div>
                        <p className="text-xs font-semibold text-brand-slate">Operating Hours</p>
                        <p className="text-brand-charcoal">{contactInfo.operatingHours}</p>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-4 rounded-xl border border-brand-border bg-brand-offwhite p-4 text-xs leading-relaxed text-brand-slate">
                  <p className="font-bold text-brand-charcoal">
                    Verified Contact Policy Active
                  </p>
                  <p className="mt-1.5">
                    Only confirmed email, phone/WhatsApp, address, and official social links
                    supplied by KELVYNT are published here. Please use any of the four validated
                    enquiry forms on this page to reach our team immediately.
                  </p>
                </div>
              )}

              {contactInfo.socialLinks && contactInfo.socialLinks.length > 0 && (
                <div className="mt-5 border-t border-brand-border pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-slate">
                    Official Social Profiles
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {contactInfo.socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-brand-border bg-brand-offwhite px-3 py-1.5 text-xs font-bold text-brand-charcoal hover:border-brand-teal"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
              <div className="flex items-center gap-2 text-brand-charcoal">
                <ShieldCheck className="h-5 w-5 text-brand-teal-deep" />
                <h3 className="text-base font-extrabold">Corporate Data Boundary</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-brand-slate">
                Submissions are validated server-side, rate-limited against spam, stored strictly as
                corporate enquiries, and never create student accounts or private academic profiles.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

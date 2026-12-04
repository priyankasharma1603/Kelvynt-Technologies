import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import Script from 'next/script';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { AppMotionProvider } from '@/components/motion/AppMotionProvider';
import { JsonLd } from '@/components/seo/JsonLd';
import { getPublicPrograms, getPublicServices, getPublicSettings } from '@/lib/cms/server-data';
import { organizationJsonLd, websiteJsonLd } from '@/lib/seo';
import { getSiteUrl } from '@/lib/utils';
import '@/styles/globals.css';

// Brand Guidelines p.5 & SRS §2.4: Manrope primary typeface (variable font)
const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getPublicSettings();
  const baseUrl = getSiteUrl();
  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: `Web Development, Custom Software & AI Automation | ${settings.companyName}`,
      template: `%s`,
    },
    description: settings.seoDefaults.defaultDescription,
    keywords: [
      'web development company',
      'custom software development',
      'Next.js development',
      'AI workflow automation',
      'UI/UX design services',
      'e-commerce development',
      'tech career development program',
      'college technical workshops',
      'KELVYNT Technologies',
    ],
    icons: {
      icon: '/icon.svg',
      shortcut: '/icon.svg',
    },
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
      : {}),
    openGraph: {
      type: 'website',
      siteName: settings.companyName,
      title: `Web Development, Custom Software & AI Automation | ${settings.companyName}`,
      description: settings.seoDefaults.defaultDescription,
      images: ['/opengraph-image'],
    },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [settings, services, programs] = await Promise.all([
    getPublicSettings(),
    getPublicServices(),
    getPublicPrograms(),
  ]);

  const socialUrls = (settings.contactInfo.socialLinks || []).map((s) => s.url).filter(Boolean);

  return (
    <html lang="en" className={manrope.variable}>
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WQ8HF2NZ"
          strategy="afterInteractive"
        />
        <Script id="google-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-43QWN7DKK8');
          `}
        </Script>
      </head>
      <body className="flex min-h-screen flex-col bg-brand-offwhite font-sans text-brand-charcoal antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand-citrine focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-brand-carbon"
        >
          Skip to main content
        </a>
        <JsonLd data={organizationJsonLd(settings.contactInfo.publicEmail, socialUrls)} />
        <JsonLd data={websiteJsonLd()} />
        <AppMotionProvider>
          <Header settings={settings} services={services} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer settings={settings} services={services} programs={programs} />
        </AppMotionProvider>
      </body>
    </html>
  );
}

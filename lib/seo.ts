import type { Metadata } from 'next';
import { getSiteUrl } from './utils';

interface MetadataParams {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildPageMetadata(params: MetadataParams): Metadata {
  const baseUrl = getSiteUrl();
  const canonicalUrl = /^https?:\/\//i.test(params.path)
    ? params.path
    : `${baseUrl}${params.path.startsWith('/') ? params.path : `/${params.path}`}`;
  const ogImage = params.ogImage
    ? params.ogImage.startsWith('http')
      ? params.ogImage
      : `${baseUrl}${params.ogImage}`
    : `${baseUrl}/opengraph-image`;

  return {
    title: params.title,
    description: params.description,
    ...(params.keywords && params.keywords.length > 0 ? { keywords: params.keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: params.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: params.title,
      description: params.description,
      url: canonicalUrl,
      siteName: 'KELVYNT Technologies',
      type: params.type || 'website',
      ...(params.publishedTime ? { publishedTime: params.publishedTime } : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: params.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: params.title,
      description: params.description,
      images: [ogImage],
    },
  };
}

export function organizationJsonLd(email?: string, socialUrls?: string[]) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'KELVYNT Technologies',
    url: siteUrl,
    logo: `${siteUrl}/images/KELVYNT%20Neon%20Ribbon%20Logo.png`,
    slogan: 'Engineering Tomorrow. Empowering People.',
    description:
      'Technology startup delivering digital solutions for businesses alongside a practical, student-friendly Career Development Program.',
    ...(email ? { email } : {}),
    ...(socialUrls && socialUrls.length > 0 ? { sameAs: socialUrls } : {}),
  };
}

export function websiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'KELVYNT Technologies',
    url: siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/insights?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function serviceJsonLd(params: { name: string; description: string; slug: string }) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    description: params.description,
    serviceType: params.name,
    url: `${siteUrl}/services/${params.slug}`,
    provider: {
      '@type': 'Organization',
      name: 'KELVYNT Technologies',
      url: siteUrl,
    },
  };
}

export function articleJsonLd(params: {
  title: string;
  description: string;
  slug: string;
  authorName: string;
  publishedDate: string;
  imageUrl: string;
}) {
  const siteUrl = getSiteUrl();
  const fullImage = params.imageUrl.startsWith('http')
    ? params.imageUrl
    : `${siteUrl}${params.imageUrl}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.title,
    description: params.description,
    url: `${siteUrl}/insights/${params.slug}`,
    datePublished: params.publishedDate,
    image: [fullImage],
    author: {
      '@type': 'Person',
      name: params.authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: 'KELVYNT Technologies',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/images/KELVYNT%20Neon%20Ribbon%20Logo.png`,
      },
    },
  };
}

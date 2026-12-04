import type { MetadataRoute } from 'next';
import {
  getPublicInsights,
  getPublicPortfolio,
  getPublicPrograms,
  getPublicServices,
} from '@/lib/cms/server-data';
import { resolveRequestSiteUrl } from '@/lib/request-site-url';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = await resolveRequestSiteUrl();
  const staticPaths = [
    '',
    '/about',
    '/services',
    '/portfolio',
    '/career-development',
    '/programs',
    '/for-colleges',
    '/for-businesses',
    '/insights',
    '/contact',
    '/privacy-policy',
    '/terms',
  ];

  const [services, portfolio, programs, insights] = await Promise.all([
    getPublicServices(),
    getPublicPortfolio(),
    getPublicPrograms(),
    getPublicInsights(),
  ]);

  const now = new Date();
  const entries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${baseUrl}${p || '/'}`,
    lastModified: now,
    changeFrequency: p === '' ? 'weekly' : 'monthly',
    priority: p === '' ? 1.0 : 0.8,
  }));

  for (const s of services) {
    entries.push({
      url: `${baseUrl}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    });
  }

  for (const p of portfolio) {
    entries.push({
      url: `${baseUrl}/portfolio/${p.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    });
  }

  for (const prog of programs) {
    entries.push({
      url: `${baseUrl}/programs/${prog.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    });
  }

  for (const art of insights) {
    entries.push({
      url: `${baseUrl}/insights/${art.slug}`,
      lastModified: new Date(art.publishedDate || now),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }

  return entries;
}

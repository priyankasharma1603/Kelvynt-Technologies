import { unstable_cache } from 'next/cache';
import {
  initialInsights,
  initialPages,
  initialPortfolioProjects,
  initialPrograms,
  initialServices,
  initialSettings,
} from '@/content/initial-data';
import { ensureDatabaseConnectedAndSeeded } from '@/server/src/config/db';
import {
  queryPublicInsightBySlug,
  queryPublicInsights,
  queryPublicPage,
  queryPublicPortfolio,
  queryPublicPortfolioBySlug,
  queryPublicProgramBySlug,
  queryPublicPrograms,
  queryPublicServiceBySlug,
  queryPublicServices,
  queryPublicSettings,
} from '@/server/src/services/publicDataService';
import type {
  InsightArticleDTO,
  PortfolioProjectDTO,
  ProgramDTO,
  ServiceDTO,
  SitePageDTO,
  SiteSettingsDTO,
} from '@/types';

const CMS_REVALIDATE_SECONDS = 300;
const EXPRESS_FETCH_TIMEOUT_MS = 4000;

function getExplicitExpressUrl(): string | null {
  const raw = process.env.EXPRESS_API_URL?.trim();
  return raw ? raw.replace(/\/+$/, '') : null;
}

function hasDirectMongoConfig(): boolean {
  return Boolean(process.env.MONGODB_URI?.trim()) || process.env.USE_IN_MEMORY_DB === 'true';
}

async function fetchFromExpress<T>(path: string): Promise<{ status: number; data: T } | null> {
  const baseUrl = getExplicitExpressUrl();
  if (!baseUrl) return null;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), EXPRESS_FETCH_TIMEOUT_MS);
    const res = await fetch(`${baseUrl}/api/v1/public${path}`, {
      next: { revalidate: CMS_REVALIDATE_SECONDS, tags: ['cms'] },
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (res.status === 404) {
      return { status: 404, data: null as unknown as T };
    }
    if (!res.ok) {
      return null;
    }
    return { status: res.status, data: (await res.json()) as T };
  } catch {
    return null;
  }
}

async function runCachedMongoQuery<T>(key: string[], fn: () => Promise<T>): Promise<T> {
  const cached = unstable_cache(
    async () => {
      await ensureDatabaseConnectedAndSeeded();
      return fn();
    },
    key,
    { revalidate: CMS_REVALIDATE_SECONDS, tags: ['cms'] }
  );
  return cached();
}

export async function getPublicSettings(): Promise<SiteSettingsDTO> {
  const expressRes = await fetchFromExpress<SiteSettingsDTO>('/settings');
  if (expressRes?.status === 200) return expressRes.data;

  if (!getExplicitExpressUrl() && hasDirectMongoConfig()) {
    try {
      const settings = await runCachedMongoQuery(['cms-settings'], queryPublicSettings);
      if (settings) return settings;
    } catch (err) {
      console.warn('[CMS] Falling back to initial settings:', err);
    }
  }
  return initialSettings;
}

export async function getPublicServices(): Promise<ServiceDTO[]> {
  const expressRes = await fetchFromExpress<ServiceDTO[]>('/services');
  if (expressRes?.status === 200) return expressRes.data;

  if (!getExplicitExpressUrl() && hasDirectMongoConfig()) {
    try {
      return await runCachedMongoQuery(['cms-services'], queryPublicServices);
    } catch (err) {
      console.warn('[CMS] Falling back to initial services:', err);
    }
  }
  return initialServices;
}

export async function getPublicServiceBySlug(slug: string): Promise<ServiceDTO | null> {
  const localMatch = initialServices.find((s) => s.slug === slug) ?? null;
  const expressRes = await fetchFromExpress<ServiceDTO>(`/services/${encodeURIComponent(slug)}`);
  if (expressRes) {
    return expressRes.status === 404 ? null : expressRes.data;
  }

  if (!getExplicitExpressUrl() && hasDirectMongoConfig()) {
    try {
      return await runCachedMongoQuery(['cms-service', slug], () => queryPublicServiceBySlug(slug));
    } catch (err) {
      console.warn('[CMS] Falling back to initial service:', err);
    }
  }
  return localMatch;
}

export async function getPublicPortfolio(): Promise<PortfolioProjectDTO[]> {
  const expressRes = await fetchFromExpress<PortfolioProjectDTO[]>('/portfolio');
  if (expressRes?.status === 200) return expressRes.data;

  if (!getExplicitExpressUrl() && hasDirectMongoConfig()) {
    try {
      return await runCachedMongoQuery(['cms-portfolio'], queryPublicPortfolio);
    } catch (err) {
      console.warn('[CMS] Falling back to initial portfolio:', err);
    }
  }
  return initialPortfolioProjects;
}

export async function getPublicPortfolioBySlug(slug: string): Promise<PortfolioProjectDTO | null> {
  const localMatch = initialPortfolioProjects.find((p) => p.slug === slug) ?? null;
  const expressRes = await fetchFromExpress<PortfolioProjectDTO>(
    `/portfolio/${encodeURIComponent(slug)}`
  );
  if (expressRes) {
    return expressRes.status === 404 ? null : expressRes.data;
  }

  if (!getExplicitExpressUrl() && hasDirectMongoConfig()) {
    try {
      return await runCachedMongoQuery(['cms-portfolio-item', slug], () =>
        queryPublicPortfolioBySlug(slug)
      );
    } catch (err) {
      console.warn('[CMS] Falling back to initial portfolio item:', err);
    }
  }
  return localMatch;
}

export async function getPublicPrograms(): Promise<ProgramDTO[]> {
  const expressRes = await fetchFromExpress<ProgramDTO[]>('/programs');
  if (expressRes?.status === 200) return expressRes.data;

  if (!getExplicitExpressUrl() && hasDirectMongoConfig()) {
    try {
      return await runCachedMongoQuery(['cms-programs'], queryPublicPrograms);
    } catch (err) {
      console.warn('[CMS] Falling back to initial programs:', err);
    }
  }
  return initialPrograms;
}

export async function getPublicProgramBySlug(slug: string): Promise<ProgramDTO | null> {
  const localMatch = initialPrograms.find((p) => p.slug === slug) ?? null;
  const expressRes = await fetchFromExpress<ProgramDTO>(`/programs/${encodeURIComponent(slug)}`);
  if (expressRes) {
    return expressRes.status === 404 ? null : expressRes.data;
  }

  if (!getExplicitExpressUrl() && hasDirectMongoConfig()) {
    try {
      return await runCachedMongoQuery(['cms-program', slug], () => queryPublicProgramBySlug(slug));
    } catch (err) {
      console.warn('[CMS] Falling back to initial program:', err);
    }
  }
  return localMatch;
}

export async function getPublicInsights(
  category?: string,
  query?: string
): Promise<InsightArticleDTO[]> {
  const params = new URLSearchParams();
  if (category && category !== 'All') params.set('category', category);
  if (query) params.set('q', query);
  const qs = params.toString() ? `?${params.toString()}` : '';

  const expressRes = await fetchFromExpress<InsightArticleDTO[]>(`/insights${qs}`);
  if (expressRes?.status === 200) return expressRes.data;

  if (!getExplicitExpressUrl() && hasDirectMongoConfig()) {
    try {
      return await runCachedMongoQuery(
        ['cms-insights', category || 'All', query || ''],
        () => queryPublicInsights(category, query)
      );
    } catch (err) {
      console.warn('[CMS] Falling back to initial insights:', err);
    }
  }

  return initialInsights.filter((article) => {
    const matchesCat = !category || category === 'All' || article.category === category;
    const q = (query || '').toLowerCase();
    const matchesQ =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQ;
  });
}

export async function getPublicInsightBySlug(
  slug: string
): Promise<{ article: InsightArticleDTO; related: InsightArticleDTO[] } | null> {
  const localArticle = initialInsights.find((a) => a.slug === slug);
  const localFallback = localArticle
    ? {
        article: localArticle,
        related: initialInsights.filter((a) => localArticle.relatedSlugs.includes(a.slug)),
      }
    : null;

  const expressRes = await fetchFromExpress<{
    article: InsightArticleDTO;
    related: InsightArticleDTO[];
  }>(`/insights/${encodeURIComponent(slug)}`);
  if (expressRes) {
    return expressRes.status === 404 ? null : expressRes.data;
  }

  if (!getExplicitExpressUrl() && hasDirectMongoConfig()) {
    try {
      return await runCachedMongoQuery(['cms-insight', slug], () => queryPublicInsightBySlug(slug));
    } catch (err) {
      console.warn('[CMS] Falling back to initial insight:', err);
    }
  }
  return localFallback;
}

export async function getPublicPage(slug: string): Promise<SitePageDTO | null> {
  const localMatch = initialPages.find((p) => p.slug === slug) ?? null;
  const expressRes = await fetchFromExpress<SitePageDTO>(`/pages/${encodeURIComponent(slug)}`);
  if (expressRes) {
    return expressRes.status === 404 ? null : expressRes.data;
  }

  if (!getExplicitExpressUrl() && hasDirectMongoConfig()) {
    try {
      return await runCachedMongoQuery(['cms-page', slug], () => queryPublicPage(slug));
    } catch (err) {
      console.warn('[CMS] Falling back to initial page:', err);
    }
  }
  return localMatch;
}

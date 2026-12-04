import { headers } from 'next/headers';
import { getSiteUrl } from './utils';

function isLocalHostHeader(host: string): boolean {
  return /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(host.trim());
}

/**
 * Resolves the canonical public origin for dynamic metadata routes (`sitemap.xml`, `robots.txt`).
 * Prefers configured non-localhost env URLs, then the incoming request Host header, then `getSiteUrl()`.
 */
export async function resolveRequestSiteUrl(): Promise<string> {
  const configured = getSiteUrl();
  const isConfiguredLocal = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?(\/|$)/i.test(
    configured
  );

  if (!isConfiguredLocal) {
    return configured;
  }

  try {
    const reqHeaders = await headers();
    const rawHost =
      reqHeaders.get('x-forwarded-host') || reqHeaders.get('host') || '';
    const host = rawHost.split(',')[0]?.trim();
    if (host && !isLocalHostHeader(host)) {
      const rawProto = reqHeaders.get('x-forwarded-proto') || 'https';
      const proto = rawProto.split(',')[0]?.trim() || 'https';
      return `${proto}://${host}`.replace(/\/+$/, '');
    }
  } catch {
    // Fallback to configured site URL outside request contexts
  }

  return configured;
}

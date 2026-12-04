import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDisplayDate(isoOrDate: string): string {
  const parsed = new Date(isoOrDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoOrDate;
  }
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function isLocalhostUrl(url: string): boolean {
  return /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?(\/|$)/i.test(url.trim());
}

function normalizeOrigin(url: string | undefined): string | null {
  const trimmed = url?.trim().replace(/\/+$/, '');
  return trimmed ? trimmed : null;
}

export function getSiteUrl(): string {
  const candidates = [
    normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL),
    normalizeOrigin(process.env.SITE_URL),
    normalizeOrigin(process.env.URL),
    normalizeOrigin(process.env.DEPLOY_PRIME_URL),
  ].filter((v): v is string => Boolean(v));

  if (process.env.NODE_ENV === 'production') {
    const nonLocal = candidates.find((url) => !isLocalhostUrl(url));
    if (nonLocal) {
      return nonLocal;
    }
  }

  return candidates[0] || 'http://localhost:3000';
}

import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

function buildAllowedOrigins(): string[] {
  const origins = new Set<string>();
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');
  origins.add(siteUrl);

  try {
    const parsed = new URL(siteUrl);
    if (parsed.hostname.startsWith('www.')) {
      origins.add(`${parsed.protocol}//${parsed.hostname.slice(4)}${parsed.port ? `:${parsed.port}` : ''}`);
    } else if (!parsed.hostname.includes('localhost') && !/^\d+\.\d+\.\d+\.\d+$/.test(parsed.hostname)) {
      origins.add(`${parsed.protocol}//www.${parsed.hostname}${parsed.port ? `:${parsed.port}` : ''}`);
    }
  } catch {
    // Ignore malformed NEXT_PUBLIC_SITE_URL fallback
  }

  for (const candidate of [
    process.env.URL,
    process.env.DEPLOY_PRIME_URL,
    ...(process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : []),
  ]) {
    if (candidate && candidate.trim()) {
      origins.add(candidate.trim().replace(/\/+$/, ''));
    }
  }

  return Array.from(origins);
}

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  apiPort: Number(process.env.PORT || process.env.API_PORT || 5000),
  apiHost: process.env.API_HOST || '0.0.0.0',
  mongodbUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/kelvynt_corporate',
  useInMemoryDb: process.env.USE_IN_MEMORY_DB === 'true',
  jwtSecret:
    process.env.JWT_SECRET ||
    (process.env.NODE_ENV === 'production'
      ? ''
      : 'dev-only-insecure-secret-change-before-production-use-64-chars'),
  cookieSecure:
    process.env.COOKIE_SECURE === 'false'
      ? false
      : process.env.COOKIE_SECURE === 'true' || process.env.NODE_ENV === 'production',
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, ''),
  allowedOrigins: buildAllowedOrigins(),
  adminSeedEmail: process.env.ADMIN_SEED_EMAIL || 'admin@kelvynt.local',
  adminSeedPassword: process.env.ADMIN_SEED_PASSWORD || 'ChangeMe!2026',
  adminSeedName: process.env.ADMIN_SEED_NAME || 'Corporate Super Admin',
  resendApiKey: process.env.RESEND_API_KEY || '',
  smtpHost: process.env.SMTP_HOST || '',
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpSecure: process.env.SMTP_SECURE === 'true',
  smtpUser: process.env.SMTP_USER || '',
  smtpPass: process.env.SMTP_PASS || '',
  mailFrom: process.env.MAIL_FROM || 'no-reply@kelvynt.example',
  enquiryNotifyTo: process.env.ENQUIRY_NOTIFY_TO || '',
  uploadsDir: path.resolve(process.cwd(), 'server', 'uploads', 'private'),
};

export function assertProductionSecrets(): void {
  if (env.nodeEnv === 'production' && (!env.jwtSecret || env.jwtSecret.length < 32)) {
    throw new Error('JWT_SECRET must be set to at least 32 characters in production.');
  }
}

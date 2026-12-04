import { afterEach, describe, expect, it } from 'vitest';
import { formatDisplayDate, getSiteUrl, slugify } from '@/lib/utils';
import {
  collegeEnquirySchema,
  enquiryUpdateSchema,
  generalEnquirySchema,
  programEnquirySchema,
  projectEnquirySchema,
  validateAttachmentMagicBytes,
} from '@/lib/validation/schemas';

describe('Utility helpers', () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it('slugifies arbitrary headings cleanly', () => {
    expect(slugify('  AI & Workflow Automation (2026)! ')).toBe('ai-workflow-automation-2026');
  });

  it('formats valid ISO date strings', () => {
    const formatted = formatDisplayDate('2026-12-03');
    expect(formatted).toContain('2026');
  });

  it('prefers non-localhost production URLs over localhost fallback in production', () => {
    process.env = {
      ...originalEnv,
      NODE_ENV: 'production',
      NEXT_PUBLIC_SITE_URL: 'http://localhost:3000',
      URL: 'https://kelvynt.com/',
    };
    expect(getSiteUrl()).toBe('https://kelvynt.com');

    process.env.NEXT_PUBLIC_SITE_URL = 'https://kelvent.com/';
    expect(getSiteUrl()).toBe('https://kelvent.com');
  });
});

describe('Enquiry schema validation & sanitization', () => {
  it('accepts a valid project enquiry and strips angle brackets', () => {
    const result = projectEnquirySchema.safeParse({
      fullName: 'Aarav <script>Patel',
      email: 'AARAV@Company.COM',
      countryCode: '+91',
      phone: '98765 43210',
      companyName: 'Example Corp',
      serviceType: 'Web Development',
      budgetRange: 'Mid-Scale Delivery',
      expectedTimeline: 'Standard (1–2 months)',
      projectBrief: 'We need a corporate Next.js website with MongoDB enquiry workflows.',
      sourcePage: '/services/web-development',
      privacyConsent: true,
      websiteUrlHoneypot: '',
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.fullName).toBe('Aarav scriptPatel');
      expect(result.data.email).toBe('aarav@company.com');
    }
  });

  it('rejects spam submissions when honeypot field is populated', () => {
    const result = generalEnquirySchema.safeParse({
      fullName: 'Bot User',
      email: 'bot@example.com',
      subject: 'Spam offer',
      message: 'This should be rejected automatically by the honeypot guard.',
      privacyConsent: true,
      websiteUrlHoneypot: 'https://spam.example',
    });
    expect(result.success).toBe(false);
  });

  it('requires official phone and institution on college enquiries', () => {
    const result = collegeEnquirySchema.safeParse({
      contactPerson: 'Dr. Rao',
      institutionName: '',
      officialEmail: 'dean@college.edu',
      phone: '12',
      collaborationType: 'Workshop',
      message: 'Short',
      privacyConsent: true,
    });
    expect(result.success).toBe(false);
  });

  it('requires non-enrolment acknowledgement on program enquiries', () => {
    const result = programEnquirySchema.safeParse({
      fullName: 'Riya Sharma',
      email: 'riya@student.edu',
      programSlug: 'core-career-development-program',
      message: 'Please share upcoming cohort dates and structure.',
      privacyConsent: true,
      enquiryAcknowledgement: false,
    });
    expect(result.success).toBe(false);
  });

  it('requires a closed reason when marking an enquiry Closed', () => {
    const missingReason = enquiryUpdateSchema.safeParse({
      status: 'Closed',
      closedReason: '',
    });
    expect(missingReason.success).toBe(false);

    const validClosed = enquiryUpdateSchema.safeParse({
      status: 'Closed',
      closedReason: 'Completed initial engagement scoping',
    });
    expect(validClosed.success).toBe(true);
  });
});

describe('Attachment magic-byte verification', () => {
  it('accepts valid PDF and PNG headers', () => {
    const pdfBuf = Buffer.from('%PDF-1.7 sample pdf content');
    const pngBuf = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    expect(validateAttachmentMagicBytes(pdfBuf, '.pdf')).toBe(true);
    expect(validateAttachmentMagicBytes(pngBuf, '.png')).toBe(true);
  });

  it('rejects spoofed executable content disguised as .pdf', () => {
    const mzExeBuf = Buffer.from('MZ\x90\x00spoofed-executable');
    expect(validateAttachmentMagicBytes(mzExeBuf, '.pdf')).toBe(false);
  });
});

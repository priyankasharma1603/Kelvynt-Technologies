import { z } from 'zod';

const cleanText = (value: string): string =>
  value
    .replace(/[<>]/g, '')
    .replace(/\r\n/g, '\n')
    .trim();

export const safeStringSchema = (min: number, max: number, label: string) =>
  z
    .string({ required_error: `${label} is required.` })
    .transform(cleanText)
    .refine((v) => v.length >= min, `${label} must be at least ${min} characters.`)
    .refine((v) => v.length <= max, `${label} must be at most ${max} characters.`);

export const optionalStringSchema = (max: number, label: string) =>
  z
    .string()
    .optional()
    .default('')
    .transform((v) => cleanText(v ?? ''))
    .refine((v) => v.length <= max, `${label} must be at most ${max} characters.`);

export const emailSchema = z
  .string({ required_error: 'Email address is required.' })
  .trim()
  .toLowerCase()
  .email('Please provide a valid email address.')
  .max(180, 'Email address is too long.');

export const optionalPhoneSchema = z
  .string()
  .optional()
  .default('')
  .transform((v) => (v ?? '').trim())
  .refine(
    (v) => v === '' || /^[+\d][\d\s\-().]{5,22}$/.test(v),
    'Please enter a valid phone number.'
  );

export const countryCodeSchema = z
  .string()
  .optional()
  .default('+91')
  .transform((v) => (v ?? '+91').trim())
  .refine((v) => /^\+\d{1,4}$/.test(v), 'Invalid country code format.');

export const consentSchema = z.preprocess(
  (val) => val === true || val === 'true' || val === 'on',
  z.literal(true, {
    errorMap: () => ({
      message: 'You must acknowledge the privacy notice before submitting.',
    }),
  })
);

export const honeypotSchema = z
  .string()
  .optional()
  .default('')
  .refine((v) => v === '', 'Automated submission rejected.');

export const projectEnquirySchema = z.object({
  fullName: safeStringSchema(2, 120, 'Full name'),
  email: emailSchema,
  countryCode: countryCodeSchema,
  phone: optionalPhoneSchema,
  companyName: optionalStringSchema(140, 'Company name'),
  serviceType: safeStringSchema(2, 120, 'Service / project type'),
  budgetRange: optionalStringSchema(100, 'Budget range'),
  expectedTimeline: optionalStringSchema(100, 'Expected timeline'),
  projectBrief: safeStringSchema(20, 4000, 'Project brief'),
  sourcePage: optionalStringSchema(200, 'Source page'),
  privacyConsent: consentSchema,
  websiteUrlHoneypot: honeypotSchema,
});

export const generalEnquirySchema = z.object({
  fullName: safeStringSchema(2, 120, 'Full name'),
  email: emailSchema,
  countryCode: countryCodeSchema,
  phone: optionalPhoneSchema,
  organization: optionalStringSchema(140, 'Organisation'),
  subject: safeStringSchema(3, 160, 'Subject / reason for contact'),
  message: safeStringSchema(15, 4000, 'Message'),
  sourcePage: optionalStringSchema(200, 'Source page'),
  privacyConsent: consentSchema,
  websiteUrlHoneypot: honeypotSchema,
});

export const collegeEnquirySchema = z.object({
  contactPerson: safeStringSchema(2, 120, 'Contact person'),
  institutionName: safeStringSchema(2, 180, 'Institution name'),
  officialEmail: emailSchema,
  countryCode: countryCodeSchema,
  phone: safeStringSchema(6, 25, 'Phone number').refine(
    (v) => /^[+\d][\d\s\-().]{5,22}$/.test(v),
    'Please enter a valid phone number.'
  ),
  collaborationType: safeStringSchema(2, 140, 'Type of collaboration'),
  audienceGroup: optionalStringSchema(140, 'Expected audience / learner group'),
  estimatedScale: optionalStringSchema(80, 'Estimated scale'),
  message: safeStringSchema(15, 4000, 'Message'),
  sourcePage: optionalStringSchema(200, 'Source page'),
  privacyConsent: consentSchema,
  websiteUrlHoneypot: honeypotSchema,
});

export const programEnquirySchema = z.object({
  fullName: safeStringSchema(2, 120, 'Full name'),
  email: emailSchema,
  countryCode: countryCodeSchema,
  phone: optionalPhoneSchema,
  programSlug: safeStringSchema(2, 120, 'Program or track of interest'),
  programTitle: optionalStringSchema(160, 'Program title'),
  educationLevel: optionalStringSchema(80, 'Current education level'),
  city: optionalStringSchema(100, 'City'),
  message: safeStringSchema(10, 3000, 'Message'),
  sourcePage: optionalStringSchema(200, 'Source page'),
  privacyConsent: consentSchema,
  enquiryAcknowledgement: consentSchema,
  websiteUrlHoneypot: honeypotSchema,
});

export const ENQUIRY_STATUS_VALUES = [
  'New',
  'Under Review',
  'Contacted',
  'Proposal / Details Sent',
  'Closed',
] as const;

export const enquiryUpdateSchema = z
  .object({
    status: z.enum(ENQUIRY_STATUS_VALUES),
    assignedTo: optionalStringSchema(140, 'Assigned owner'),
    internalNotes: optionalStringSchema(2000, 'Internal notes'),
    closedReason: optionalStringSchema(300, 'Closed reason'),
  })
  .refine(
    (data) => data.status !== 'Closed' || data.closedReason.trim().length >= 3,
    {
      message: 'Please record a brief outcome or reason when closing an enquiry.',
      path: ['closedReason'],
    }
  );

export const adminLoginSchema = z.object({
  email: emailSchema,
  password: z.string().min(8, 'Password must be at least 8 characters.').max(128),
});

export const createAdminUserSchema = z.object({
  name: safeStringSchema(2, 100, 'Full name'),
  email: emailSchema,
  password: z
    .string()
    .min(10, 'Password must be at least 10 characters.')
    .max(128)
    .regex(/[A-Z]/, 'Password must include an uppercase letter.')
    .regex(/[a-z]/, 'Password must include a lowercase letter.')
    .regex(/[0-9]/, 'Password must include a number.'),
  role: z.enum(['Super Admin', 'Content Editor', 'Enquiry Manager']),
});

export const updateAdminUserSchema = z.object({
  name: safeStringSchema(2, 100, 'Full name').optional(),
  role: z.enum(['Super Admin', 'Content Editor', 'Enquiry Manager']).optional(),
  active: z.boolean().optional(),
});

export const ALLOWED_ATTACHMENT_EXTENSIONS = new Set([
  '.pdf',
  '.doc',
  '.docx',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
]);

export const ALLOWED_ATTACHMENT_MIMES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/png',
  'image/jpeg',
  'image/webp',
]);

export const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateAttachmentMagicBytes(buffer: Buffer, ext: string): boolean {
  if (!buffer || buffer.length < 4) return false;
  const normalizedExt = ext.toLowerCase();
  if (normalizedExt === '.pdf') {
    return buffer.subarray(0, 4).toString('ascii') === '%PDF';
  }
  if (normalizedExt === '.png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (normalizedExt === '.jpg' || normalizedExt === '.jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (normalizedExt === '.webp') {
    return (
      buffer.length >= 12 &&
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  if (normalizedExt === '.docx') {
    return buffer[0] === 0x50 && buffer[1] === 0x4b && buffer[2] === 0x03 && buffer[3] === 0x04;
  }
  if (normalizedExt === '.doc') {
    return (
      buffer[0] === 0xd0 &&
      buffer[1] === 0xcf &&
      buffer[2] === 0x11 &&
      buffer[3] === 0xe0
    );
  }
  return false;
}

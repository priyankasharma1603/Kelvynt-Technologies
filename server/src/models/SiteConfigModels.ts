import mongoose, { Schema, type Document } from 'mongoose';
import type { SitePageDTO, SiteSettingsDTO } from '@/types';

export interface SitePageDocument extends Omit<SitePageDTO, '_id'>, Document {}

const SitePageSchema = new Schema<SitePageDocument>(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    heroHeadline: { type: String, required: true, trim: true },
    heroSubheadline: { type: String, required: true, trim: true },
    bodySections: {
      type: [
        {
          heading: String,
          content: String,
          bullets: [String],
        },
      ],
      default: [],
    },
    teamMembers: {
      type: [
        {
          id: String,
          name: String,
          role: String,
          bio: String,
          photoUrl: String,
          photoAlt: String,
          approvedForPublic: Boolean,
        },
      ],
      default: [],
    },
    seoTitle: { type: String, required: true, trim: true },
    metaDescription: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'published',
    },
    updatedBy: { type: String },
  },
  { timestamps: true, collection: 'site_pages' }
);

export const SitePageModel =
  (mongoose.models.SitePage as mongoose.Model<SitePageDocument>) ||
  mongoose.model<SitePageDocument>('SitePage', SitePageSchema);

export interface SiteSettingsDocument extends Omit<SiteSettingsDTO, '_id'>, Document {
  singletonKey: string;
}

const SiteSettingsSchema = new Schema<SiteSettingsDocument>(
  {
    singletonKey: { type: String, default: 'corporate_settings', unique: true },
    companyName: { type: String, required: true },
    tagline: { type: String, required: true },
    brandNarrative: { type: String, required: true },
    navigationLinks: {
      type: [{ label: String, href: String, enabled: Boolean }],
      default: [],
    },
    footerQuickLinks: {
      type: [{ label: String, href: String, enabled: Boolean }],
      default: [],
    },
    contactInfo: {
      publicEmail: { type: String, default: '' },
      publicPhone: { type: String, default: '' },
      publicWhatsApp: { type: String, default: '' },
      businessAddress: { type: String, default: '' },
      serviceArea: { type: String, default: '' },
      operatingHours: { type: String, default: '' },
      socialLinks: {
        type: [{ label: String, url: String }],
        default: [],
      },
    },
    formOptions: {
      serviceTypes: { type: [String], default: [] },
      budgetRanges: { type: [String], default: [] },
      expectedTimelines: { type: [String], default: [] },
      collaborationTypes: { type: [String], default: [] },
      requirePhoneOnProjectForm: { type: Boolean, default: false },
      requirePhoneOnProgramForm: { type: Boolean, default: false },
      notificationRecipients: { type: [String], default: [] },
      futureStudentPortalUrl: { type: String, default: '' },
    },
    seoDefaults: {
      siteTitleSuffix: { type: String, default: 'KELVYNT Technologies' },
      defaultDescription: { type: String, default: '' },
      ogImageUrl: { type: String, default: '/opengraph-image' },
    },
    updatedBy: { type: String },
  },
  { timestamps: true, collection: 'site_settings' }
);

export const SiteSettingsModel =
  (mongoose.models.SiteSettings as mongoose.Model<SiteSettingsDocument>) ||
  mongoose.model<SiteSettingsDocument>('SiteSettings', SiteSettingsSchema);

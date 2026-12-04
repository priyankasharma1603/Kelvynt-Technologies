import mongoose, { Schema, type Document } from 'mongoose';
import type { PortfolioProjectDTO } from '@/types';

export interface PortfolioDocument extends Omit<PortfolioProjectDTO, '_id'>, Document {}

const PortfolioSchema = new Schema<PortfolioDocument>(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    industry: { type: String, required: true, trim: true },
    shortSummary: { type: String, required: true, trim: true },
    challenge: { type: String, required: true, trim: true },
    objectives: { type: [String], default: [] },
    solution: { type: String, required: true, trim: true },
    deliveredScope: { type: [String], default: [] },
    technologies: { type: [String], default: [] },
    projectStatus: { type: String, required: true, trim: true },
    completionDate: { type: String, required: true, trim: true },
    entryType: {
      type: String,
      enum: ['client_case_study', 'capability_blueprint'],
      default: 'capability_blueprint',
    },
    clientPermissionVerified: { type: Boolean, default: false },
    clientName: { type: String, trim: true },
    clientLogoUrl: { type: String, trim: true },
    clientLogoAlt: { type: String, trim: true },
    liveWebsiteUrl: { type: String, trim: true },
    liveWebsiteAuthorized: { type: Boolean, default: false },
    screenshots: {
      type: [{ url: String, alt: String, caption: String }],
      default: [],
    },
    measurableOutcomes: { type: [String], default: [] },
    outcomesVerified: { type: Boolean, default: false },
    testimonial: {
      type: {
        quote: String,
        author: String,
        role: String,
        permissionVerified: Boolean,
      },
      required: false,
    },
    featured: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'draft',
      index: true,
    },
    seoTitle: { type: String, required: true, trim: true },
    metaDescription: { type: String, required: true, trim: true },
    updatedBy: { type: String },
    publishedAt: { type: String },
  },
  { timestamps: true, collection: 'portfolio_projects' }
);

export const PortfolioModel =
  (mongoose.models.PortfolioProject as mongoose.Model<PortfolioDocument>) ||
  mongoose.model<PortfolioDocument>('PortfolioProject', PortfolioSchema);

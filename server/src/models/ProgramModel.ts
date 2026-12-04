import mongoose, { Schema, type Document } from 'mongoose';
import type { ProgramDTO } from '@/types';

export interface ProgramDocument extends Omit<ProgramDTO, '_id'>, Document {}

const ProgramSchema = new Schema<ProgramDocument>(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    programKind: {
      type: String,
      enum: ['career_discovery', 'course'],
      default: 'career_discovery',
    },
    tagline: { type: String, required: true, trim: true },
    overview: { type: String, required: true, trim: true },
    objectives: { type: [String], default: [] },
    suitableAudience: { type: [String], default: [] },
    careerDomains: {
      type: [
        {
          group: { type: String, enum: ['Technology', 'Business and Other Careers'] },
          domains: [String],
        },
      ],
      default: [],
    },
    duration: { type: String, required: true, trim: true },
    deliveryFormat: { type: String, required: true, trim: true },
    schedule: { type: String, required: true, trim: true },
    cohortDates: { type: String, required: true, trim: true },
    sessionPlan: {
      type: [{ title: String, focus: String }],
      default: [],
    },
    activities: { type: [String], default: [] },
    expertInteractionNote: { type: String, default: '' },
    sampleExercise: { type: String, default: '' },
    inclusions: { type: [String], default: [] },
    prerequisites: { type: String, default: '' },
    eligibility: { type: String, default: '' },
    capacity: { type: String, default: '' },
    enquirySteps: { type: [String], default: [] },
    commercials: {
      feeDisplay: { type: String, default: '' },
      taxesNote: { type: String, default: '' },
      paymentSchedule: { type: String, default: '' },
      scholarshipsNote: { type: String, default: '' },
      refundPolicy: { type: String, default: '' },
      approvedForPublic: { type: Boolean, default: false },
    },
    faqs: {
      type: [{ question: String, answer: String }],
      default: [],
    },
    responsibleDisclaimer: { type: String, required: true },
    futurePortalUrl: { type: String, default: '' },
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
  { timestamps: true, collection: 'programs' }
);

export const ProgramModel =
  (mongoose.models.Program as mongoose.Model<ProgramDocument>) ||
  mongoose.model<ProgramDocument>('Program', ProgramSchema);

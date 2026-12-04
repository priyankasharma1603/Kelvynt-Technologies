import mongoose, { Schema, type Document } from 'mongoose';
import type { ServiceDTO } from '@/types';

export interface ServiceDocument extends Omit<ServiceDTO, '_id'>, Document {}

const ServiceSchema = new Schema<ServiceDocument>(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    shortSummary: { type: String, required: true, trim: true },
    valueProposition: { type: String, required: true, trim: true },
    customerProblem: { type: String, required: true, trim: true },
    solutionApproach: { type: String, required: true, trim: true },
    whatWeDeliver: { type: [String], default: [] },
    outsideScope: { type: [String], default: [] },
    deliveryStages: {
      type: [{ stage: String, description: String }],
      default: [],
    },
    technologies: { type: [String], default: [] },
    deliverables: { type: [String], default: [] },
    clientInputsRequired: { type: [String], default: [] },
    faqs: {
      type: [{ question: String, answer: String }],
      default: [],
    },
    relatedCaseStudySlugs: { type: [String], default: [] },
    displayOrder: { type: Number, default: 0 },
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
  { timestamps: true, collection: 'services' }
);

export const ServiceModel =
  (mongoose.models.Service as mongoose.Model<ServiceDocument>) ||
  mongoose.model<ServiceDocument>('Service', ServiceSchema);

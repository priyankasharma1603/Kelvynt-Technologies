import mongoose, { Schema, type Document } from 'mongoose';
import type { InsightArticleDTO } from '@/types';

export interface InsightDocument extends Omit<InsightArticleDTO, '_id'>, Document {}

const InsightSchema = new Schema<InsightDocument>(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    excerpt: { type: String, required: true, trim: true },
    body: { type: [String], required: true, default: [] },
    authorName: { type: String, required: true, trim: true },
    authorRole: { type: String, default: '' },
    publishedDate: { type: String, required: true },
    readingTime: { type: String, default: '4 min read' },
    coverImageUrl: { type: String, required: true },
    coverImageAlt: { type: String, required: true },
    tags: { type: [String], default: [] },
    relatedSlugs: { type: [String], default: [] },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'draft',
      index: true,
    },
    seoTitle: { type: String, required: true, trim: true },
    metaDescription: { type: String, required: true, trim: true },
    canonicalUrl: { type: String, default: '' },
    socialImageUrl: { type: String, default: '' },
    updatedBy: { type: String },
    publishedAt: { type: String },
  },
  { timestamps: true, collection: 'insights' }
);

export const InsightModel =
  (mongoose.models.Insight as mongoose.Model<InsightDocument>) ||
  mongoose.model<InsightDocument>('Insight', InsightSchema);

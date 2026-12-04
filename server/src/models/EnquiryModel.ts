import mongoose, { Schema, type Document } from 'mongoose';
import type { EnquiryDTO } from '@/types';

export interface EnquiryDocument extends Omit<EnquiryDTO, '_id' | 'createdAt' | 'updatedAt'>, Document {}

const EnquirySchema = new Schema<EnquiryDocument>(
  {
    enquiryType: {
      type: String,
      enum: ['project', 'general', 'college', 'program'],
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['New', 'Under Review', 'Contacted', 'Proposal / Details Sent', 'Closed'],
      default: 'New',
      index: true,
    },
    closedReason: { type: String, trim: true },
    assignedTo: { type: String, trim: true },
    internalNotes: { type: String, trim: true },
    sourcePage: { type: String, default: '/contact' },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    countryCode: { type: String, trim: true },
    organization: { type: String, trim: true },
    subject: { type: String, trim: true },
    serviceType: { type: String, trim: true },
    budgetRange: { type: String, trim: true },
    expectedTimeline: { type: String, trim: true },
    projectBrief: { type: String, trim: true },
    attachment: {
      type: {
        originalName: String,
        storedFileName: String,
        mimeType: String,
        sizeBytes: Number,
        data: { type: Buffer, select: false },
      },
      required: false,
    },
    collaborationType: { type: String, trim: true },
    audienceGroup: { type: String, trim: true },
    estimatedScale: { type: String, trim: true },
    programSlug: { type: String, trim: true },
    programTitle: { type: String, trim: true },
    educationLevel: { type: String, trim: true },
    city: { type: String, trim: true },
    message: { type: String, required: true, trim: true },
    privacyConsent: { type: Boolean, required: true },
  },
  { timestamps: true, collection: 'enquiries' }
);

EnquirySchema.index({ createdAt: -1 });

export const EnquiryModel =
  (mongoose.models.Enquiry as mongoose.Model<EnquiryDocument>) ||
  mongoose.model<EnquiryDocument>('Enquiry', EnquirySchema);

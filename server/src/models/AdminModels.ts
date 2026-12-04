import mongoose, { Schema, type Document } from 'mongoose';
import type { ActivityLogDTO, UserRole } from '@/types';

export interface AdminUserDocument extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  active: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AdminUserSchema = new Schema<AdminUserDocument>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ['Super Admin', 'Content Editor', 'Enquiry Manager'],
      required: true,
    },
    active: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
  },
  { timestamps: true, collection: 'admin_users' }
);

export const AdminUserModel =
  (mongoose.models.AdminUser as mongoose.Model<AdminUserDocument>) ||
  mongoose.model<AdminUserDocument>('AdminUser', AdminUserSchema);

export interface ActivityLogDocument extends Omit<ActivityLogDTO, '_id' | 'createdAt'>, Document {
  createdAt: Date;
}

const ActivityLogSchema = new Schema<ActivityLogDocument>(
  {
    actorId: { type: String },
    actorEmail: { type: String, required: true },
    actorRole: {
      type: String,
      enum: ['Super Admin', 'Content Editor', 'Enquiry Manager', 'System'],
      required: true,
    },
    action: { type: String, required: true },
    targetType: { type: String, required: true },
    targetId: { type: String },
    summary: { type: String, required: true },
    ipAddress: { type: String },
  },
  { timestamps: true, collection: 'activity_logs' }
);

ActivityLogSchema.index({ createdAt: -1 });

export const ActivityLogModel =
  (mongoose.models.ActivityLog as mongoose.Model<ActivityLogDocument>) ||
  mongoose.model<ActivityLogDocument>('ActivityLog', ActivityLogSchema);

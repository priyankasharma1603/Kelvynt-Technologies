import { ActivityLogModel } from '../models/AdminModels';
import type { UserRole } from '@/types';

interface AuditParams {
  actorId?: string;
  actorEmail: string;
  actorRole: UserRole | 'System';
  action: string;
  targetType: string;
  targetId?: string;
  summary: string;
  ipAddress?: string;
}

export async function recordActivityLog(params: AuditParams): Promise<void> {
  try {
    await ActivityLogModel.create({
      actorId: params.actorId,
      actorEmail: params.actorEmail,
      actorRole: params.actorRole,
      action: params.action,
      targetType: params.targetType,
      targetId: params.targetId,
      summary: params.summary,
      ipAddress: params.ipAddress,
    });
  } catch (err) {
    console.error('[AuditLog] Failed to record activity log:', err);
  }
}

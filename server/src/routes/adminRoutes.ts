import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { Router } from 'express';
import {
  createAdminUserSchema,
  enquiryUpdateSchema,
  updateAdminUserSchema,
} from '@/lib/validation/schemas';
import { slugify } from '@/lib/utils';
import { env } from '../config/env';
import {
  type AuthenticatedRequest,
  requireAdminAuth,
  requireRole,
} from '../middleware/authMiddleware';
import { ActivityLogModel, AdminUserModel } from '../models/AdminModels';
import { EnquiryModel } from '../models/EnquiryModel';
import { InsightModel } from '../models/InsightModel';
import { PortfolioModel } from '../models/PortfolioModel';
import { ProgramModel } from '../models/ProgramModel';
import { ServiceModel } from '../models/ServiceModel';
import { SitePageModel, SiteSettingsModel } from '../models/SiteConfigModels';
import { recordActivityLog } from '../services/auditService';
import type { PublishStatus } from '@/types';

const router = Router();
router.use(requireAdminAuth);

function validatePublishStatus(value: unknown): PublishStatus | null {
  if (value === 'draft' || value === 'published' || value === 'archived') {
    return value;
  }
  return null;
}

router.get('/overview', async (req: AuthenticatedRequest, res, next) => {
  try {
    const role = req.admin?.role;
    const canViewContent = role === 'Super Admin' || role === 'Content Editor';
    const canViewEnquiries = role === 'Super Admin' || role === 'Enquiry Manager';

    const [
      servicesCount,
      portfolioCount,
      programsCount,
      insightsCount,
      enquiriesTotal,
      enquiriesNew,
      recentLogs,
    ] = await Promise.all([
      canViewContent ? ServiceModel.countDocuments() : Promise.resolve(null),
      canViewContent ? PortfolioModel.countDocuments() : Promise.resolve(null),
      canViewContent ? ProgramModel.countDocuments() : Promise.resolve(null),
      canViewContent ? InsightModel.countDocuments() : Promise.resolve(null),
      canViewEnquiries ? EnquiryModel.countDocuments() : Promise.resolve(null),
      canViewEnquiries ? EnquiryModel.countDocuments({ status: 'New' }) : Promise.resolve(null),
      role === 'Super Admin'
        ? ActivityLogModel.find().sort({ createdAt: -1 }).limit(15).lean()
        : Promise.resolve([]),
    ]);

    res.json({
      role,
      counts: {
        services: servicesCount,
        portfolio: portfolioCount,
        programs: programsCount,
        insights: insightsCount,
        enquiriesTotal,
        enquiriesNew,
      },
      recentLogs,
    });
  } catch (err) {
    next(err);
  }
});

// ==================== CONTENT MANAGEMENT (Super Admin & Content Editor) ====================

router.get(
  '/preview/:kind/:slug',
  requireRole('Super Admin', 'Content Editor'),
  async (req, res, next) => {
    try {
      const slug = req.params.slug.toLowerCase();
      const kind = req.params.kind;
      let item: unknown = null;

      if (kind === 'service') item = await ServiceModel.findOne({ slug }).lean();
      else if (kind === 'portfolio') item = await PortfolioModel.findOne({ slug }).lean();
      else if (kind === 'program') item = await ProgramModel.findOne({ slug }).lean();
      else if (kind === 'insight') item = await InsightModel.findOne({ slug }).lean();
      else if (kind === 'page') item = await SitePageModel.findOne({ slug }).lean();

      if (!item) {
        res.status(404).json({ error: 'Preview content item not found.' });
        return;
      }
      res.json({ kind, item });
    } catch (err) {
      next(err);
    }
  }
);

// Services
router.get('/services', requireRole('Super Admin', 'Content Editor'), async (_req, res, next) => {
  try {
    const items = await ServiceModel.find().sort({ displayOrder: 1, title: 1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post(
  '/services',
  requireRole('Super Admin', 'Content Editor'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const payload = req.body || {};
      const title = String(payload.title || '').trim();
      const slug = slugify(String(payload.slug || title));
      if (!title || !slug || !payload.seoTitle || !payload.metaDescription) {
        res.status(400).json({
          error: 'Title, slug, SEO title, and meta description are required.',
        });
        return;
      }
      const created = await ServiceModel.create({
        ...payload,
        slug,
        status: validatePublishStatus(payload.status) || 'draft',
        updatedBy: req.admin?.email,
        publishedAt: payload.status === 'published' ? new Date().toISOString() : undefined,
      });
      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Content Editor',
        action: 'CREATE_SERVICE',
        targetType: 'Service',
        targetId: String(created._id),
        summary: `Created service "${created.title}" (${created.status})`,
        ipAddress: req.ip,
      });
      res.status(201).json(created);
    } catch (err) {
      next(err);
    }
  }
);

router.put(
  '/services/:id',
  requireRole('Super Admin', 'Content Editor'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const payload = req.body || {};
      const status = validatePublishStatus(payload.status);
      const updated = await ServiceModel.findByIdAndUpdate(
        req.params.id,
        {
          ...payload,
          ...(payload.slug ? { slug: slugify(String(payload.slug)) } : {}),
          ...(status ? { status } : {}),
          updatedBy: req.admin?.email,
          ...(status === 'published' ? { publishedAt: new Date().toISOString() } : {}),
        },
        { new: true, runValidators: true }
      );
      if (!updated) {
        res.status(404).json({ error: 'Service not found.' });
        return;
      }
      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Content Editor',
        action: 'UPDATE_SERVICE',
        targetType: 'Service',
        targetId: String(updated._id),
        summary: `Updated service "${updated.title}" (${updated.status})`,
        ipAddress: req.ip,
      });
      res.json(updated);
    } catch (err) {
      next(err);
    }
  }
);

router.patch(
  '/services/:id/status',
  requireRole('Super Admin', 'Content Editor'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const status = validatePublishStatus(req.body?.status);
      if (!status) {
        res.status(400).json({ error: 'Invalid status. Use draft, published, or archived.' });
        return;
      }
      const updated = await ServiceModel.findByIdAndUpdate(
        req.params.id,
        {
          status,
          updatedBy: req.admin?.email,
          ...(status === 'published' ? { publishedAt: new Date().toISOString() } : {}),
        },
        { new: true }
      );
      if (!updated) {
        res.status(404).json({ error: 'Service not found.' });
        return;
      }
      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Content Editor',
        action: 'STATUS_SERVICE',
        targetType: 'Service',
        targetId: String(updated._id),
        summary: `Set service "${updated.title}" status to ${status}`,
        ipAddress: req.ip,
      });
      res.json(updated);
    } catch (err) {
      next(err);
    }
  }
);

// Portfolio
router.get('/portfolio', requireRole('Super Admin', 'Content Editor'), async (_req, res, next) => {
  try {
    const items = await PortfolioModel.find().sort({ updatedAt: -1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post(
  '/portfolio',
  requireRole('Super Admin', 'Content Editor'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const payload = req.body || {};
      const title = String(payload.title || '').trim();
      const slug = slugify(String(payload.slug || title));
      if (!title || !slug || !payload.seoTitle || !payload.metaDescription) {
        res.status(400).json({
          error: 'Title, slug, SEO title, and meta description are required.',
        });
        return;
      }
      if (Array.isArray(payload.screenshots)) {
        const missingAlt = payload.screenshots.some(
          (s: { url?: string; alt?: string }) => s.url && !String(s.alt || '').trim()
        );
        if (missingAlt) {
          res.status(400).json({ error: 'Descriptive alt text is required for every screenshot.' });
          return;
        }
      }
      const created = await PortfolioModel.create({
        ...payload,
        slug,
        status: validatePublishStatus(payload.status) || 'draft',
        updatedBy: req.admin?.email,
        publishedAt: payload.status === 'published' ? new Date().toISOString() : undefined,
      });
      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Content Editor',
        action: 'CREATE_PORTFOLIO',
        targetType: 'PortfolioProject',
        targetId: String(created._id),
        summary: `Created portfolio entry "${created.title}" (${created.status})`,
        ipAddress: req.ip,
      });
      res.status(201).json(created);
    } catch (err) {
      next(err);
    }
  }
);

router.put(
  '/portfolio/:id',
  requireRole('Super Admin', 'Content Editor'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const payload = req.body || {};
      const status = validatePublishStatus(payload.status);
      const updated = await PortfolioModel.findByIdAndUpdate(
        req.params.id,
        {
          ...payload,
          ...(payload.slug ? { slug: slugify(String(payload.slug)) } : {}),
          ...(status ? { status } : {}),
          updatedBy: req.admin?.email,
          ...(status === 'published' ? { publishedAt: new Date().toISOString() } : {}),
        },
        { new: true, runValidators: true }
      );
      if (!updated) {
        res.status(404).json({ error: 'Portfolio project not found.' });
        return;
      }
      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Content Editor',
        action: 'UPDATE_PORTFOLIO',
        targetType: 'PortfolioProject',
        targetId: String(updated._id),
        summary: `Updated portfolio entry "${updated.title}" (${updated.status})`,
        ipAddress: req.ip,
      });
      res.json(updated);
    } catch (err) {
      next(err);
    }
  }
);

router.patch(
  '/portfolio/:id/status',
  requireRole('Super Admin', 'Content Editor'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const status = validatePublishStatus(req.body?.status);
      if (!status) {
        res.status(400).json({ error: 'Invalid status. Use draft, published, or archived.' });
        return;
      }
      const updated = await PortfolioModel.findByIdAndUpdate(
        req.params.id,
        {
          status,
          updatedBy: req.admin?.email,
          ...(status === 'published' ? { publishedAt: new Date().toISOString() } : {}),
        },
        { new: true }
      );
      if (!updated) {
        res.status(404).json({ error: 'Portfolio project not found.' });
        return;
      }
      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Content Editor',
        action: 'STATUS_PORTFOLIO',
        targetType: 'PortfolioProject',
        targetId: String(updated._id),
        summary: `Set portfolio "${updated.title}" status to ${status}`,
        ipAddress: req.ip,
      });
      res.json(updated);
    } catch (err) {
      next(err);
    }
  }
);

// Programs
router.get('/programs', requireRole('Super Admin', 'Content Editor'), async (_req, res, next) => {
  try {
    const items = await ProgramModel.find().sort({ updatedAt: -1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post(
  '/programs',
  requireRole('Super Admin', 'Content Editor'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const payload = req.body || {};
      const title = String(payload.title || '').trim();
      const slug = slugify(String(payload.slug || title));
      if (!title || !slug || !payload.seoTitle || !payload.metaDescription) {
        res.status(400).json({
          error: 'Title, slug, SEO title, and meta description are required.',
        });
        return;
      }
      const created = await ProgramModel.create({
        ...payload,
        slug,
        status: validatePublishStatus(payload.status) || 'draft',
        updatedBy: req.admin?.email,
        publishedAt: payload.status === 'published' ? new Date().toISOString() : undefined,
      });
      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Content Editor',
        action: 'CREATE_PROGRAM',
        targetType: 'Program',
        targetId: String(created._id),
        summary: `Created program "${created.title}" (${created.status})`,
        ipAddress: req.ip,
      });
      res.status(201).json(created);
    } catch (err) {
      next(err);
    }
  }
);

router.put(
  '/programs/:id',
  requireRole('Super Admin', 'Content Editor'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const payload = req.body || {};
      const status = validatePublishStatus(payload.status);
      const updated = await ProgramModel.findByIdAndUpdate(
        req.params.id,
        {
          ...payload,
          ...(payload.slug ? { slug: slugify(String(payload.slug)) } : {}),
          ...(status ? { status } : {}),
          updatedBy: req.admin?.email,
          ...(status === 'published' ? { publishedAt: new Date().toISOString() } : {}),
        },
        { new: true, runValidators: true }
      );
      if (!updated) {
        res.status(404).json({ error: 'Program not found.' });
        return;
      }
      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Content Editor',
        action: 'UPDATE_PROGRAM',
        targetType: 'Program',
        targetId: String(updated._id),
        summary: `Updated program "${updated.title}" (${updated.status})`,
        ipAddress: req.ip,
      });
      res.json(updated);
    } catch (err) {
      next(err);
    }
  }
);

router.patch(
  '/programs/:id/status',
  requireRole('Super Admin', 'Content Editor'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const status = validatePublishStatus(req.body?.status);
      if (!status) {
        res.status(400).json({ error: 'Invalid status. Use draft, published, or archived.' });
        return;
      }
      const updated = await ProgramModel.findByIdAndUpdate(
        req.params.id,
        {
          status,
          updatedBy: req.admin?.email,
          ...(status === 'published' ? { publishedAt: new Date().toISOString() } : {}),
        },
        { new: true }
      );
      if (!updated) {
        res.status(404).json({ error: 'Program not found.' });
        return;
      }
      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Content Editor',
        action: 'STATUS_PROGRAM',
        targetType: 'Program',
        targetId: String(updated._id),
        summary: `Set program "${updated.title}" status to ${status}`,
        ipAddress: req.ip,
      });
      res.json(updated);
    } catch (err) {
      next(err);
    }
  }
);

// Insights / Blog
router.get('/insights', requireRole('Super Admin', 'Content Editor'), async (_req, res, next) => {
  try {
    const items = await InsightModel.find().sort({ publishedDate: -1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post(
  '/insights',
  requireRole('Super Admin', 'Content Editor'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const payload = req.body || {};
      const title = String(payload.title || '').trim();
      const slug = slugify(String(payload.slug || title));
      if (
        !title ||
        !slug ||
        !payload.coverImageUrl ||
        !payload.coverImageAlt ||
        !payload.seoTitle ||
        !payload.metaDescription
      ) {
        res.status(400).json({
          error:
            'Title, slug, cover image URL, descriptive alt text, SEO title, and meta description are required.',
        });
        return;
      }
      const created = await InsightModel.create({
        ...payload,
        slug,
        status: validatePublishStatus(payload.status) || 'draft',
        updatedBy: req.admin?.email,
        publishedAt: payload.status === 'published' ? new Date().toISOString() : undefined,
      });
      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Content Editor',
        action: 'CREATE_INSIGHT',
        targetType: 'Insight',
        targetId: String(created._id),
        summary: `Created article "${created.title}" (${created.status})`,
        ipAddress: req.ip,
      });
      res.status(201).json(created);
    } catch (err) {
      next(err);
    }
  }
);

router.put(
  '/insights/:id',
  requireRole('Super Admin', 'Content Editor'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const payload = req.body || {};
      const status = validatePublishStatus(payload.status);
      if (payload.coverImageUrl && !String(payload.coverImageAlt || '').trim()) {
        res.status(400).json({ error: 'Cover image alt text is required.' });
        return;
      }
      const updated = await InsightModel.findByIdAndUpdate(
        req.params.id,
        {
          ...payload,
          ...(payload.slug ? { slug: slugify(String(payload.slug)) } : {}),
          ...(status ? { status } : {}),
          updatedBy: req.admin?.email,
          ...(status === 'published' ? { publishedAt: new Date().toISOString() } : {}),
        },
        { new: true, runValidators: true }
      );
      if (!updated) {
        res.status(404).json({ error: 'Article not found.' });
        return;
      }
      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Content Editor',
        action: 'UPDATE_INSIGHT',
        targetType: 'Insight',
        targetId: String(updated._id),
        summary: `Updated article "${updated.title}" (${updated.status})`,
        ipAddress: req.ip,
      });
      res.json(updated);
    } catch (err) {
      next(err);
    }
  }
);

router.patch(
  '/insights/:id/status',
  requireRole('Super Admin', 'Content Editor'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const status = validatePublishStatus(req.body?.status);
      if (!status) {
        res.status(400).json({ error: 'Invalid status. Use draft, published, or archived.' });
        return;
      }
      const updated = await InsightModel.findByIdAndUpdate(
        req.params.id,
        {
          status,
          updatedBy: req.admin?.email,
          ...(status === 'published' ? { publishedAt: new Date().toISOString() } : {}),
        },
        { new: true }
      );
      if (!updated) {
        res.status(404).json({ error: 'Article not found.' });
        return;
      }
      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Content Editor',
        action: 'STATUS_INSIGHT',
        targetType: 'Insight',
        targetId: String(updated._id),
        summary: `Set article "${updated.title}" status to ${status}`,
        ipAddress: req.ip,
      });
      res.json(updated);
    } catch (err) {
      next(err);
    }
  }
);

// Site Pages
router.get('/pages', requireRole('Super Admin', 'Content Editor'), async (_req, res, next) => {
  try {
    const pages = await SitePageModel.find().sort({ slug: 1 }).lean();
    res.json(pages);
  } catch (err) {
    next(err);
  }
});

router.put(
  '/pages/:slug',
  requireRole('Super Admin', 'Content Editor'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const payload = req.body || {};
      const status = validatePublishStatus(payload.status) || 'published';
      const updated = await SitePageModel.findOneAndUpdate(
        { slug: req.params.slug.toLowerCase() },
        {
          ...payload,
          slug: req.params.slug.toLowerCase(),
          status,
          updatedBy: req.admin?.email,
        },
        { new: true, upsert: true, runValidators: true }
      );
      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Content Editor',
        action: 'UPDATE_PAGE',
        targetType: 'SitePage',
        targetId: updated.slug,
        summary: `Updated corporate page "${updated.slug}" (${updated.status})`,
        ipAddress: req.ip,
      });
      res.json(updated);
    } catch (err) {
      next(err);
    }
  }
);

// ==================== ENQUIRY MANAGEMENT (Super Admin & Enquiry Manager) ====================

router.get(
  '/enquiries',
  requireRole('Super Admin', 'Enquiry Manager'),
  async (req, res, next) => {
    try {
      const filter: Record<string, unknown> = {};
      if (typeof req.query.type === 'string' && req.query.type !== 'all') {
        filter.enquiryType = req.query.type;
      }
      if (typeof req.query.status === 'string' && req.query.status !== 'all') {
        filter.status = req.query.status;
      }
      if (typeof req.query.q === 'string' && req.query.q.trim()) {
        const escaped = req.query.q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(escaped, 'i');
        filter.$or = [{ fullName: regex }, { email: regex }, { organization: regex }, { message: regex }];
      }

      const items = await EnquiryModel.find(filter).sort({ createdAt: -1 }).lean();
      res.json(items);
    } catch (err) {
      next(err);
    }
  }
);

router.get(
  '/enquiries/:id',
  requireRole('Super Admin', 'Enquiry Manager'),
  async (req, res, next) => {
    try {
      const item = await EnquiryModel.findById(req.params.id).lean();
      if (!item) {
        res.status(404).json({ error: 'Enquiry not found.' });
        return;
      }
      res.json(item);
    } catch (err) {
      next(err);
    }
  }
);

router.patch(
  '/enquiries/:id',
  requireRole('Super Admin', 'Enquiry Manager'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const parsed = enquiryUpdateSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: 'Invalid enquiry update payload.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        });
        return;
      }

      const updated = await EnquiryModel.findByIdAndUpdate(
        req.params.id,
        {
          status: parsed.data.status,
          assignedTo: parsed.data.assignedTo,
          internalNotes: parsed.data.internalNotes,
          closedReason: parsed.data.status === 'Closed' ? parsed.data.closedReason : '',
        },
        { new: true }
      );
      if (!updated) {
        res.status(404).json({ error: 'Enquiry not found.' });
        return;
      }

      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Enquiry Manager',
        action: 'UPDATE_ENQUIRY',
        targetType: 'Enquiry',
        targetId: String(updated._id),
        summary: `Updated enquiry (${updated.fullName}) status to "${updated.status}"`,
        ipAddress: req.ip,
      });

      res.json(updated);
    } catch (err) {
      next(err);
    }
  }
);

router.get(
  '/enquiries/:id/attachment',
  requireRole('Super Admin', 'Enquiry Manager'),
  async (req, res, next) => {
    try {
      const item = await EnquiryModel.findById(req.params.id).select('+attachment.data').lean();
      if (!item || !item.attachment?.storedFileName) {
        res.status(404).json({ error: 'Attachment not found.' });
        return;
      }

      const attachmentData = (item.attachment as { data?: Buffer | { buffer?: Uint8Array } }).data;
      if (attachmentData) {
        const buffer = Buffer.isBuffer(attachmentData)
          ? attachmentData
          : attachmentData.buffer
            ? Buffer.from(attachmentData.buffer)
            : null;
        if (buffer) {
          const downloadName = path
            .basename(item.attachment.originalName || 'attachment')
            .replace(/["\r\n]/g, '_');
          res.setHeader('Content-Type', item.attachment.mimeType || 'application/octet-stream');
          res.setHeader('Content-Disposition', `attachment; filename="${downloadName}"`);
          res.send(buffer);
          return;
        }
      }

      const safeFileName = path.basename(item.attachment.storedFileName);
      const resolvedPath = path.resolve(env.uploadsDir, safeFileName);
      if (!resolvedPath.startsWith(env.uploadsDir) || !fs.existsSync(resolvedPath)) {
        res.status(404).json({ error: 'Stored attachment file does not exist.' });
        return;
      }
      res.download(resolvedPath, item.attachment.originalName);
    } catch (err) {
      next(err);
    }
  }
);

// ==================== SETTINGS, USERS & LOGS (Super Admin ONLY) ====================

router.get('/settings', requireRole('Super Admin'), async (_req, res, next) => {
  try {
    const settings = await SiteSettingsModel.findOne({ singletonKey: 'corporate_settings' }).lean();
    res.json(settings);
  } catch (err) {
    next(err);
  }
});

router.put('/settings', requireRole('Super Admin'), async (req: AuthenticatedRequest, res, next) => {
  try {
    const payload = req.body || {};
    const updated = await SiteSettingsModel.findOneAndUpdate(
      { singletonKey: 'corporate_settings' },
      { ...payload, singletonKey: 'corporate_settings', updatedBy: req.admin?.email },
      { new: true, upsert: true }
    );
    await recordActivityLog({
      actorId: req.admin?.id,
      actorEmail: req.admin?.email || '',
      actorRole: req.admin?.role || 'Super Admin',
      action: 'UPDATE_SETTINGS',
      targetType: 'SiteSettings',
      targetId: 'corporate_settings',
      summary: 'Updated corporate site settings, navigation, or contact configuration',
      ipAddress: req.ip,
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.get('/users', requireRole('Super Admin'), async (_req, res, next) => {
  try {
    const users = await AdminUserModel.find({}, { passwordHash: 0 }).sort({ createdAt: -1 }).lean();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

router.post('/users', requireRole('Super Admin'), async (req: AuthenticatedRequest, res, next) => {
  try {
    const parsed = createAdminUserSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Validation failed for new admin account.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const existing = await AdminUserModel.findOne({ email: parsed.data.email.toLowerCase() });
    if (existing) {
      res.status(409).json({ error: 'An admin user with this email already exists.' });
      return;
    }

    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    const created = await AdminUserModel.create({
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      passwordHash,
      role: parsed.data.role,
      active: true,
    });

    await recordActivityLog({
      actorId: req.admin?.id,
      actorEmail: req.admin?.email || '',
      actorRole: req.admin?.role || 'Super Admin',
      action: 'CREATE_ADMIN_USER',
      targetType: 'AdminUser',
      targetId: String(created._id),
      summary: `Created admin account ${created.email} (${created.role})`,
      ipAddress: req.ip,
    });

    res.status(201).json({
      _id: created._id,
      name: created.name,
      email: created.email,
      role: created.role,
      active: created.active,
      createdAt: created.createdAt,
    });
  } catch (err) {
    next(err);
  }
});

router.patch(
  '/users/:id',
  requireRole('Super Admin'),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const parsed = updateAdminUserSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: 'Invalid admin user update payload.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        });
        return;
      }

      if (req.admin?.id === req.params.id && parsed.data.active === false) {
        res.status(400).json({ error: 'You cannot deactivate your own active Super Admin account.' });
        return;
      }

      const updated = await AdminUserModel.findByIdAndUpdate(
        req.params.id,
        parsed.data,
        { new: true, projection: { passwordHash: 0 } }
      );
      if (!updated) {
        res.status(404).json({ error: 'Admin user not found.' });
        return;
      }

      await recordActivityLog({
        actorId: req.admin?.id,
        actorEmail: req.admin?.email || '',
        actorRole: req.admin?.role || 'Super Admin',
        action: 'UPDATE_ADMIN_USER',
        targetType: 'AdminUser',
        targetId: String(updated._id),
        summary: `Updated admin user ${updated.email} (role: ${updated.role}, active: ${updated.active})`,
        ipAddress: req.ip,
      });

      res.json(updated);
    } catch (err) {
      next(err);
    }
  }
);

router.get('/logs', requireRole('Super Admin'), async (_req, res, next) => {
  try {
    const logs = await ActivityLogModel.find().sort({ createdAt: -1 }).limit(100).lean();
    res.json(logs);
  } catch (err) {
    next(err);
  }
});

export default router;

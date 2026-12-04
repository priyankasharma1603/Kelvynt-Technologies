import type { NextFunction, Request, Response } from 'express';
import { Router } from 'express';
import {
  collegeEnquirySchema,
  generalEnquirySchema,
  programEnquirySchema,
  projectEnquirySchema,
} from '@/lib/validation/schemas';
import { EnquiryModel } from '../models/EnquiryModel';
import { SiteSettingsModel } from '../models/SiteConfigModels';
import { enquiryRateLimiter } from '../middleware/rateLimiters';
import {
  projectAttachmentUpload,
  saveValidatedAttachment,
} from '../middleware/uploadMiddleware';
import { dispatchEnquiryNotifications } from '../services/emailService';

const router = Router();

function uploadSingleMiddleware(req: Request, res: Response, next: NextFunction): void {
  const contentType = req.headers['content-type'] || '';
  if (!contentType.includes('multipart/form-data')) {
    next();
    return;
  }
  projectAttachmentUpload.single('attachment')(req, res, (err: unknown) => {
    if (err) {
      const message =
        err instanceof Error ? err.message : 'Attachment upload failed validation.';
      res.status(400).json({
        error: message,
        fieldErrors: { attachment: [message] },
      });
      return;
    }
    next();
  });
}

router.post('/project', enquiryRateLimiter, uploadSingleMiddleware, async (req, res, next) => {
  try {
    const parsed = projectEnquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Please review the highlighted fields before submitting your project enquiry.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const settings = await SiteSettingsModel.findOne({ singletonKey: 'corporate_settings' }).lean();
    if (settings?.formOptions?.requirePhoneOnProjectForm && !parsed.data.phone) {
      res.status(400).json({
        error: 'Phone number is required by current enquiry policy.',
        fieldErrors: { phone: ['Please provide a contact phone number.'] },
      });
      return;
    }

    let attachmentMeta:
      | {
          originalName: string;
          storedFileName: string;
          mimeType: string;
          sizeBytes: number;
          data: Buffer;
        }
      | undefined;

    if (req.file) {
      try {
        attachmentMeta = await saveValidatedAttachment(req.file);
      } catch (uploadErr) {
        const msg =
          uploadErr instanceof Error ? uploadErr.message : 'Invalid file attachment.';
        res.status(400).json({
          error: msg,
          fieldErrors: { attachment: [msg] },
        });
        return;
      }
    }

    const enquiry = await EnquiryModel.create({
      enquiryType: 'project',
      status: 'New',
      sourcePage: parsed.data.sourcePage || '/contact',
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      countryCode: parsed.data.countryCode,
      phone: parsed.data.phone,
      organization: parsed.data.companyName,
      serviceType: parsed.data.serviceType,
      budgetRange: parsed.data.budgetRange,
      expectedTimeline: parsed.data.expectedTimeline,
      projectBrief: parsed.data.projectBrief,
      attachment: attachmentMeta,
      message: parsed.data.projectBrief,
      privacyConsent: true,
    });

    const notification = await dispatchEnquiryNotifications(enquiry);

    res.status(201).json({
      success: true,
      referenceId: String(enquiry._id),
      message: 'Your project enquiry has been received. Our team will respond shortly.',
      notification,
    });
  } catch (err) {
    next(err);
  }
});

router.post('/general', enquiryRateLimiter, async (req, res, next) => {
  try {
    const parsed = generalEnquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Please review the highlighted fields before submitting your message.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const enquiry = await EnquiryModel.create({
      enquiryType: 'general',
      status: 'New',
      sourcePage: parsed.data.sourcePage || '/contact',
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      countryCode: parsed.data.countryCode,
      phone: parsed.data.phone,
      organization: parsed.data.organization,
      subject: parsed.data.subject,
      message: parsed.data.message,
      privacyConsent: true,
    });

    const notification = await dispatchEnquiryNotifications(enquiry);

    res.status(201).json({
      success: true,
      referenceId: String(enquiry._id),
      message: 'Thank you for contacting KELVYNT Technologies. Your message has been recorded.',
      notification,
    });
  } catch (err) {
    next(err);
  }
});

router.post('/college', enquiryRateLimiter, async (req, res, next) => {
  try {
    const parsed = collegeEnquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Please complete all required institutional enquiry fields.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const enquiry = await EnquiryModel.create({
      enquiryType: 'college',
      status: 'New',
      sourcePage: parsed.data.sourcePage || '/for-colleges',
      fullName: parsed.data.contactPerson,
      email: parsed.data.officialEmail,
      countryCode: parsed.data.countryCode,
      phone: parsed.data.phone,
      organization: parsed.data.institutionName,
      collaborationType: parsed.data.collaborationType,
      audienceGroup: parsed.data.audienceGroup,
      estimatedScale: parsed.data.estimatedScale,
      message: parsed.data.message,
      privacyConsent: true,
    });

    const notification = await dispatchEnquiryNotifications(enquiry);

    res.status(201).json({
      success: true,
      referenceId: String(enquiry._id),
      message:
        'Your institutional collaboration enquiry has been submitted to our partnerships desk.',
      notification,
    });
  } catch (err) {
    next(err);
  }
});

router.post('/program', enquiryRateLimiter, async (req, res, next) => {
  try {
    const parsed = programEnquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Please review the highlighted fields before submitting your program enquiry.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const settings = await SiteSettingsModel.findOne({ singletonKey: 'corporate_settings' }).lean();
    if (settings?.formOptions?.requirePhoneOnProgramForm && !parsed.data.phone) {
      res.status(400).json({
        error: 'Phone number is required by current program enquiry policy.',
        fieldErrors: { phone: ['Please provide a contact phone number.'] },
      });
      return;
    }

    const enquiry = await EnquiryModel.create({
      enquiryType: 'program',
      status: 'New',
      sourcePage: parsed.data.sourcePage || '/programs',
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      countryCode: parsed.data.countryCode,
      phone: parsed.data.phone,
      programSlug: parsed.data.programSlug,
      programTitle: parsed.data.programTitle || parsed.data.programSlug,
      educationLevel: parsed.data.educationLevel,
      city: parsed.data.city,
      message: parsed.data.message,
      privacyConsent: true,
    });

    const notification = await dispatchEnquiryNotifications(enquiry);

    res.status(201).json({
      success: true,
      referenceId: String(enquiry._id),
      message:
        'Your program enquiry has been received. Note: this is an enquiry only and does not create a student account or course enrolment.',
      notification,
    });
  } catch (err) {
    next(err);
  }
});

export default router;

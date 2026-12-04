import nodemailer from 'nodemailer';
import { env } from '../config/env';
import type { EnquiryDocument } from '../models/EnquiryModel';
import { SiteSettingsModel } from '../models/SiteConfigModels';

export interface NotificationResult {
  staffNotified: boolean;
  senderAcknowledged: boolean;
  transport: 'resend' | 'smtp' | 'dev-log';
}

async function sendEmailMessage(params: {
  to: string[];
  subject: string;
  text: string;
  html: string;
}): Promise<{ delivered: boolean; transport: 'resend' | 'smtp' | 'dev-log' }> {
  if (params.to.length === 0) {
    return { delivered: false, transport: 'dev-log' };
  }

  if (env.resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: env.mailFrom,
          to: params.to,
          subject: params.subject,
          text: params.text,
          html: params.html,
        }),
      });
      if (response.ok) {
        return { delivered: true, transport: 'resend' };
      }
      console.error('[EmailService] Resend API returned status:', response.status);
    } catch (error) {
      console.error('[EmailService] Resend send failed:', error);
    }
  }

  if (env.smtpHost && env.smtpUser) {
    try {
      const transporter = nodemailer.createTransport({
        host: env.smtpHost,
        port: env.smtpPort,
        secure: env.smtpSecure,
        auth: {
          user: env.smtpUser,
          pass: env.smtpPass,
        },
      });
      await transporter.sendMail({
        from: env.mailFrom,
        to: params.to.join(', '),
        subject: params.subject,
        text: params.text,
        html: params.html,
      });
      return { delivered: true, transport: 'smtp' };
    } catch (error) {
      console.error('[EmailService] SMTP send failed:', error);
    }
  }

  if (env.nodeEnv !== 'test') {
    console.info(
      `[EmailService:dev-log] To: ${params.to.join(', ')} | Subject: ${params.subject}`
    );
  }
  return { delivered: false, transport: 'dev-log' };
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function dispatchEnquiryNotifications(
  enquiry: EnquiryDocument
): Promise<NotificationResult> {
  const settings = await SiteSettingsModel.findOne({ singletonKey: 'corporate_settings' }).lean();
  const configuredRecipients = Array.isArray(settings?.formOptions?.notificationRecipients)
    ? settings.formOptions.notificationRecipients.filter(Boolean)
    : [];

  const staffRecipients =
    configuredRecipients.length > 0
      ? configuredRecipients
      : env.enquiryNotifyTo
        ? env.enquiryNotifyTo.split(',').map((s) => s.trim()).filter(Boolean)
        : ['enquiries@kelvynt.local'];

  const typeLabels: Record<string, string> = {
    project: 'Project Enquiry',
    general: 'General Contact Enquiry',
    college: 'College / Institutional Enquiry',
    program: 'Program / Career Development Enquiry',
  };

  const label = typeLabels[enquiry.enquiryType] || 'Corporate Enquiry';
  const subject = `[KELVYNT] New ${label} from ${enquiry.fullName}`;

  const detailLines = [
    `Type: ${label}`,
    `Reference ID: ${String(enquiry._id)}`,
    `Name: ${enquiry.fullName}`,
    `Email: ${enquiry.email}`,
    enquiry.phone ? `Phone: ${enquiry.countryCode || ''} ${enquiry.phone}`.trim() : null,
    enquiry.organization ? `Organisation / Institution: ${enquiry.organization}` : null,
    enquiry.serviceType ? `Service / Project Type: ${enquiry.serviceType}` : null,
    enquiry.budgetRange ? `Budget Range: ${enquiry.budgetRange}` : null,
    enquiry.expectedTimeline ? `Expected Timeline: ${enquiry.expectedTimeline}` : null,
    enquiry.collaborationType ? `Collaboration Type: ${enquiry.collaborationType}` : null,
    enquiry.programTitle ? `Program: ${enquiry.programTitle}` : null,
    enquiry.educationLevel ? `Education Level: ${enquiry.educationLevel}` : null,
    enquiry.city ? `City: ${enquiry.city}` : null,
    `Source Page: ${enquiry.sourcePage}`,
    '',
    'Message / Brief:',
    enquiry.message,
  ].filter((line): line is string => line !== null);

  const staffSend = await sendEmailMessage({
    to: staffRecipients,
    subject,
    text: detailLines.join('\n'),
    html: `<div style="font-family: sans-serif; color: #1A1A1A;">
      <h2 style="color: #1A1A1A;">${escapeHtml(subject)}</h2>
      <pre style="white-space: pre-wrap; font-family: inherit; background: #F6F7F4; padding: 16px; border-radius: 8px;">${escapeHtml(detailLines.join('\n'))}</pre>
    </div>`,
  });

  const ackSubject = `We received your ${label.toLowerCase()} — KELVYNT Technologies`;
  const ackText = [
    `Hello ${enquiry.fullName},`,
    '',
    `Thank you for reaching out to KELVYNT Technologies. Your ${label.toLowerCase()} (Ref: ${String(enquiry._id)}) has been recorded by our corporate team.`,
    enquiry.enquiryType === 'program'
      ? 'Please note: this submission is a program enquiry only and does not create a student account or course enrolment.'
      : '',
    '',
    'A member of our team will review your message and respond shortly.',
    '',
    'Regards,',
    'KELVYNT Technologies',
    'Engineering Tomorrow. Empowering People.',
  ]
    .filter((line) => line !== undefined)
    .join('\n');

  const senderSend = await sendEmailMessage({
    to: [enquiry.email],
    subject: ackSubject,
    text: ackText,
    html: `<div style="font-family: sans-serif; color: #1A1A1A; line-height: 1.6;">
      <h2 style="color: #1A1A1A;">Thank you for contacting KELVYNT Technologies</h2>
      <p>Hello ${escapeHtml(enquiry.fullName)},</p>
      <p>Your ${escapeHtml(label.toLowerCase())} (Reference ID: <strong>${escapeHtml(String(enquiry._id))}</strong>) has been received and routed to our team.</p>
      ${
        enquiry.enquiryType === 'program'
          ? '<p><em>Note: Submitting this form records a program enquiry only and does not create a student account or enrolment.</em></p>'
          : ''
      }
      <p>Best regards,<br/><strong>KELVYNT Technologies</strong><br/>Engineering Tomorrow. Empowering People.</p>
    </div>`,
  });

  return {
    staffNotified: staffSend.delivered || staffSend.transport === 'dev-log',
    senderAcknowledged: senderSend.delivered || senderSend.transport === 'dev-log',
    transport: staffSend.transport,
  };
}

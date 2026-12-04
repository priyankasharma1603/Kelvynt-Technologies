'use client';

import { AlertCircle, CheckCircle2, Paperclip } from 'lucide-react';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import type { SiteSettingsDTO } from '@/types';

const COUNTRY_CODES = ['+91', '+1', '+44', '+65', '+971', '+61', '+49'];

interface FieldErrors {
  [key: string]: string[] | undefined;
}

export function ProjectEnquiryForm({
  settings,
  defaultServiceType = '',
  sourcePage = '/contact',
}: {
  settings: SiteSettingsDTO;
  defaultServiceType?: string;
  sourcePage?: string;
}) {
  const serviceOptions = settings.formOptions.serviceTypes || [];
  const budgetOptions = settings.formOptions.budgetRanges || [];
  const timelineOptions = settings.formOptions.expectedTimelines || [];
  const phoneRequired = settings.formOptions.requirePhoneOnProjectForm;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [serviceType, setServiceType] = useState(
    serviceOptions.includes(defaultServiceType) ? defaultServiceType : serviceOptions[0] || ''
  );
  const [budgetRange, setBudgetRange] = useState('');
  const [expectedTimeline, setExpectedTimeline] = useState('');
  const [projectBrief, setProjectBrief] = useState('');
  const [attachment, setAttachment] = useState<File | null>(null);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [successRef, setSuccessRef] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMessage('');
    setFieldErrors({});
    setSuccessRef('');

    if (attachment && attachment.size > 5 * 1024 * 1024) {
      setFieldErrors({ attachment: ['Attachment must be 5 MB or smaller.'] });
      setErrorMessage('Please choose an attachment under 5 MB.');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('fullName', fullName);
      formData.append('email', email);
      formData.append('countryCode', countryCode);
      formData.append('phone', phone);
      formData.append('companyName', companyName);
      formData.append('serviceType', serviceType);
      formData.append('budgetRange', budgetRange);
      formData.append('expectedTimeline', expectedTimeline);
      formData.append('projectBrief', projectBrief);
      formData.append('sourcePage', sourcePage);
      formData.append('privacyConsent', String(privacyConsent));
      formData.append('websiteUrlHoneypot', honeypot);
      if (attachment) {
        formData.append('attachment', attachment);
      }

      const res = await fetch('/api/v1/enquiries/project', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || 'Unable to submit your project enquiry.');
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setSuccessRef(data.referenceId || 'SUBMITTED');
      setFullName('');
      setEmail('');
      setPhone('');
      setCompanyName('');
      setBudgetRange('');
      setExpectedTimeline('');
      setProjectBrief('');
      setAttachment(null);
      setPrivacyConsent(false);
    } catch {
      setErrorMessage('Network error while submitting your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {successRef && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 rounded-xl border border-brand-teal/50 bg-brand-teal/10 p-4 text-sm text-brand-charcoal"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal-deep" />
          <div>
            <p className="font-bold">Project enquiry submitted successfully.</p>
            <p className="mt-1">
              Reference ID: <span className="font-mono font-bold">{successRef}</span>. Our
              engineering team has been notified and will respond shortly.
            </p>
          </div>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{errorMessage}</p>
        </div>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor="project-website-honeypot">Leave blank</label>
        <input
          id="project-website-honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="project-fullName" className="block text-sm font-bold text-brand-charcoal">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="project-fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-charcoal"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="project-email" className="block text-sm font-bold text-brand-charcoal">
            Work Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="project-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-charcoal"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.email[0]}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="project-phone" className="block text-sm font-bold text-brand-charcoal">
            Phone Number {phoneRequired ? <span className="text-red-600">*</span> : '(Optional)'}
          </label>
          <div className="mt-1.5 flex gap-2">
            <select
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="w-24 rounded-lg border border-brand-border bg-white px-2.5 py-2.5 text-sm text-brand-charcoal"
            >
              {COUNTRY_CODES.map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
            </select>
            <input
              id="project-phone"
              type="tel"
              required={phoneRequired}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              className="w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-charcoal"
            />
          </div>
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.phone[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="project-company" className="block text-sm font-bold text-brand-charcoal">
            Company / Organisation (Optional)
          </label>
          <input
            id="project-company"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Company name"
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-charcoal"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="project-serviceType"
            className="block text-sm font-bold text-brand-charcoal"
          >
            Service / Project Type <span className="text-red-600">*</span>
          </label>
          <select
            id="project-serviceType"
            required
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-charcoal"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.serviceType && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.serviceType[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="project-budget" className="block text-sm font-bold text-brand-charcoal">
            Budget Range (Optional)
          </label>
          <select
            id="project-budget"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-charcoal"
          >
            <option value="">Select scope / budget</option>
            {budgetOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="project-timeline" className="block text-sm font-bold text-brand-charcoal">
            Expected Timeline (Optional)
          </label>
          <select
            id="project-timeline"
            value={expectedTimeline}
            onChange={(e) => setExpectedTimeline(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-charcoal"
          >
            <option value="">Select target timeline</option>
            {timelineOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="project-brief" className="block text-sm font-bold text-brand-charcoal">
          Project Brief &amp; Objectives <span className="text-red-600">*</span>
        </label>
        <textarea
          id="project-brief"
          required
          rows={4}
          value={projectBrief}
          onChange={(e) => setProjectBrief(e.target.value)}
          placeholder="Describe your product goals, users, integrations, or challenge (min 20 characters)..."
          className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-charcoal"
        />
        {fieldErrors.projectBrief && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.projectBrief[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="project-attachment" className="block text-sm font-bold text-brand-charcoal">
          Supporting Brief / RFP Attachment (Optional)
        </label>
        <div className="mt-1.5 flex items-center gap-3 rounded-lg border border-dashed border-brand-border bg-brand-offwhite px-4 py-3">
          <Paperclip className="h-4 w-4 shrink-0 text-brand-slate" />
          <input
            id="project-attachment"
            type="file"
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
            onChange={(e) => setAttachment(e.target.files?.[0] || null)}
            className="w-full text-xs text-brand-slate file:mr-3 file:rounded-full file:border-0 file:bg-brand-charcoal file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white"
          />
        </div>
        <p className="mt-1 text-xs text-brand-slate">
          Accepted formats: PDF, DOC, DOCX, PNG, JPG, WEBP up to 5 MB. Stored privately.
        </p>
        {fieldErrors.attachment && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.attachment[0]}</p>
        )}
      </div>

      <div className="space-y-1">
        <label className="flex items-start gap-2.5 text-sm text-brand-charcoal">
          <input
            type="checkbox"
            checked={privacyConsent}
            onChange={(e) => setPrivacyConsent(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-brand-border text-brand-teal-deep"
          />
          <span>
            I acknowledge that KELVYNT Technologies will process this corporate project enquiry in
            accordance with the{' '}
            <Link href="/privacy-policy" className="font-bold text-brand-teal-deep underline">
              Privacy Policy
            </Link>
            . <span className="text-red-600">*</span>
          </span>
        </label>
        {fieldErrors.privacyConsent && (
          <p className="text-xs text-red-600">{fieldErrors.privacyConsent[0]}</p>
        )}
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={submitting}>
        {submitting ? 'Submitting Project Enquiry...' : 'Submit Project Enquiry'}
      </Button>
    </form>
  );
}

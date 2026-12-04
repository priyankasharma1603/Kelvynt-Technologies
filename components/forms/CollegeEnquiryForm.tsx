'use client';

import { AlertCircle, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import type { SiteSettingsDTO } from '@/types';

const COUNTRY_CODES = ['+91', '+1', '+44', '+65', '+971', '+61', '+49'];

interface FieldErrors {
  [key: string]: string[] | undefined;
}

export function CollegeEnquiryForm({
  settings,
  sourcePage = '/for-colleges',
}: {
  settings: SiteSettingsDTO;
  sourcePage?: string;
}) {
  const collaborationOptions = settings.formOptions.collaborationTypes || [];

  const [contactPerson, setContactPerson] = useState('');
  const [institutionName, setInstitutionName] = useState('');
  const [officialEmail, setOfficialEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [collaborationType, setCollaborationType] = useState(collaborationOptions[0] || '');
  const [audienceGroup, setAudienceGroup] = useState('');
  const [estimatedScale, setEstimatedScale] = useState('');
  const [message, setMessage] = useState('');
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
    setSubmitting(true);

    try {
      const res = await fetch('/api/v1/enquiries/college', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contactPerson,
          institutionName,
          officialEmail,
          countryCode,
          phone,
          collaborationType,
          audienceGroup,
          estimatedScale,
          message,
          sourcePage,
          privacyConsent,
          websiteUrlHoneypot: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || 'Unable to submit institutional enquiry.');
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setSuccessRef(data.referenceId || 'SUBMITTED');
      setContactPerson('');
      setInstitutionName('');
      setOfficialEmail('');
      setPhone('');
      setAudienceGroup('');
      setEstimatedScale('');
      setMessage('');
      setPrivacyConsent(false);
    } catch {
      setErrorMessage('Network error while submitting your institutional enquiry.');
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
            <p className="font-bold">Institutional enquiry submitted.</p>
            <p className="mt-1">
              Reference ID: <span className="font-mono font-bold">{successRef}</span>. Our
              institutional partnerships coordinator will follow up shortly.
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
        <label htmlFor="college-honeypot">Leave blank</label>
        <input
          id="college-honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="college-person" className="block text-sm font-bold text-brand-charcoal">
            Contact Person <span className="text-red-600">*</span>
          </label>
          <input
            id="college-person"
            type="text"
            required
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
            placeholder="Faculty coordinator, HOD, or Dean"
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
          />
          {fieldErrors.contactPerson && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.contactPerson[0]}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="college-institution"
            className="block text-sm font-bold text-brand-charcoal"
          >
            Institution / College Name <span className="text-red-600">*</span>
          </label>
          <input
            id="college-institution"
            type="text"
            required
            value={institutionName}
            onChange={(e) => setInstitutionName(e.target.value)}
            placeholder="College or university name"
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
          />
          {fieldErrors.institutionName && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.institutionName[0]}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="college-email" className="block text-sm font-bold text-brand-charcoal">
            Official Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="college-email"
            type="email"
            required
            value={officialEmail}
            onChange={(e) => setOfficialEmail(e.target.value)}
            placeholder="coordinator@institution.edu"
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
          />
          {fieldErrors.officialEmail && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.officialEmail[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="college-phone" className="block text-sm font-bold text-brand-charcoal">
            Official Phone Number <span className="text-red-600">*</span>
          </label>
          <div className="mt-1.5 flex gap-2">
            <select
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="w-24 rounded-lg border border-brand-border bg-white px-2.5 py-2.5 text-sm"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              id="college-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Contact phone"
              className="w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
            />
          </div>
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.phone[0]}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="college-collab" className="block text-sm font-bold text-brand-charcoal">
            Type of Collaboration <span className="text-red-600">*</span>
          </label>
          <select
            id="college-collab"
            required
            value={collaborationType}
            onChange={(e) => setCollaborationType(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3 py-2.5 text-sm"
          >
            {collaborationOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.collaborationType && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.collaborationType[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="college-audience" className="block text-sm font-bold text-brand-charcoal">
            Learner Group (Optional)
          </label>
          <input
            id="college-audience"
            type="text"
            value={audienceGroup}
            onChange={(e) => setAudienceGroup(e.target.value)}
            placeholder="e.g., 2nd Year CSE / BCA"
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="college-scale" className="block text-sm font-bold text-brand-charcoal">
            Estimated Scale (Optional)
          </label>
          <input
            id="college-scale"
            type="text"
            value={estimatedScale}
            onChange={(e) => setEstimatedScale(e.target.value)}
            placeholder="e.g., 100 students"
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="college-message" className="block text-sm font-bold text-brand-charcoal">
          Collaboration Objectives &amp; Preferred Timing <span className="text-red-600">*</span>
        </label>
        <textarea
          id="college-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your student cohort, semester calendar, and preferred tracks..."
          className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.message[0]}</p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-sm text-brand-charcoal">
          <input
            type="checkbox"
            checked={privacyConsent}
            onChange={(e) => setPrivacyConsent(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-brand-border text-brand-teal-deep"
          />
          <span>
            I acknowledge the{' '}
            <Link href="/privacy-policy" className="font-bold text-brand-teal-deep underline">
              Privacy Policy
            </Link>{' '}
            for institutional enquiry correspondence. <span className="text-red-600">*</span>
          </span>
        </label>
        {fieldErrors.privacyConsent && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.privacyConsent[0]}</p>
        )}
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={submitting}>
        {submitting ? 'Submitting Institutional Enquiry...' : 'Submit Institutional Enquiry'}
      </Button>
    </form>
  );
}

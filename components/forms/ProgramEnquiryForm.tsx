'use client';

import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import type { ProgramDTO, SiteSettingsDTO } from '@/types';

const COUNTRY_CODES = ['+91', '+1', '+44', '+65', '+971', '+61', '+49'];

interface FieldErrors {
  [key: string]: string[] | undefined;
}

export function ProgramEnquiryForm({
  programs,
  settings,
  defaultProgramSlug = '',
  sourcePage = '/programs',
}: {
  programs: ProgramDTO[];
  settings: SiteSettingsDTO;
  defaultProgramSlug?: string;
  sourcePage?: string;
}) {
  const phoneRequired = settings.formOptions.requirePhoneOnProgramForm;
  const initialProgram = programs.find((p) => p.slug === defaultProgramSlug) || programs[0];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [programSlug, setProgramSlug] = useState(
    initialProgram?.slug || 'core-career-development-program'
  );
  const [educationLevel, setEducationLevel] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [enquiryAcknowledgement, setEnquiryAcknowledgement] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [successRef, setSuccessRef] = useState('');

  const selectedProgramObj = programs.find((p) => p.slug === programSlug);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMessage('');
    setFieldErrors({});
    setSuccessRef('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/v1/enquiries/program', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          countryCode,
          phone,
          programSlug,
          programTitle: selectedProgramObj?.title || programSlug,
          educationLevel,
          city,
          message,
          sourcePage,
          privacyConsent,
          enquiryAcknowledgement,
          websiteUrlHoneypot: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || 'Unable to submit your program enquiry.');
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setSuccessRef(data.referenceId || 'SUBMITTED');
      setFullName('');
      setEmail('');
      setPhone('');
      setEducationLevel('');
      setCity('');
      setMessage('');
      setPrivacyConsent(false);
      setEnquiryAcknowledgement(false);
    } catch {
      setErrorMessage('Network error while submitting your program enquiry.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="flex items-start gap-3 rounded-xl border border-brand-teal/40 bg-brand-teal/10 p-4 text-xs leading-relaxed text-brand-charcoal">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-deep" />
        <p>
          <strong>Program Enquiry Notice:</strong> Submitting this form requests cohort dates,
          track details, and confirmed fee terms from our team. It does <strong>not</strong> create
          a student account, store academic records, or confirm course enrolment.
        </p>
      </div>

      {successRef && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 rounded-xl border border-brand-teal/50 bg-brand-teal/15 p-4 text-sm text-brand-charcoal"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal-deep" />
          <div>
            <p className="font-bold">Program enquiry received.</p>
            <p className="mt-1">
              Reference ID: <span className="font-mono font-bold">{successRef}</span>. Our Career
              Development coordinator will reply with cohort information shortly.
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
        <label htmlFor="program-honeypot">Leave blank</label>
        <input
          id="program-honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="program-name" className="block text-sm font-bold text-brand-charcoal">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="program-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="program-email" className="block text-sm font-bold text-brand-charcoal">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="program-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.email[0]}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="program-phone" className="block text-sm font-bold text-brand-charcoal">
            Phone Number {phoneRequired ? <span className="text-red-600">*</span> : '(Optional)'}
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
              id="program-phone"
              type="tel"
              required={phoneRequired}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              className="w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
            />
          </div>
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.phone[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="program-select" className="block text-sm font-bold text-brand-charcoal">
            Program / Track of Interest <span className="text-red-600">*</span>
          </label>
          <select
            id="program-select"
            required
            value={programSlug}
            onChange={(e) => setProgramSlug(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3 py-2.5 text-sm"
          >
            {programs.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.title}
              </option>
            ))}
          </select>
          {fieldErrors.programSlug && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.programSlug[0]}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="program-level" className="block text-sm font-bold text-brand-charcoal">
            Current Education Level (Optional)
          </label>
          <select
            id="program-level"
            value={educationLevel}
            onChange={(e) => setEducationLevel(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3 py-2.5 text-sm"
          >
            <option value="">Prefer not to specify</option>
            <option value="First-Year Student">First-Year Student</option>
            <option value="Second-Year Student">Second-Year Student</option>
            <option value="Third-Year Student">Third-Year Student</option>
            <option value="Final-Year Student">Final-Year Student</option>
            <option value="Fresh Graduate">Fresh Graduate</option>
            <option value="Parent / Guardian">Parent / Guardian</option>
          </select>
        </div>

        <div>
          <label htmlFor="program-city" className="block text-sm font-bold text-brand-charcoal">
            City (Optional)
          </label>
          <input
            id="program-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Only if helpful for batch timing"
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="program-message" className="block text-sm font-bold text-brand-charcoal">
          Preferred Technical Track or Questions <span className="text-red-600">*</span>
        </label>
        <textarea
          id="program-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Let us know which track (Web Dev, Python & Data, AI, Cybersecurity, UI/UX, QA) or cohort details you need..."
          className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.message[0]}</p>
        )}
      </div>

      <div className="space-y-2.5">
        <label className="flex items-start gap-2.5 text-sm text-brand-charcoal">
          <input
            type="checkbox"
            checked={enquiryAcknowledgement}
            onChange={(e) => setEnquiryAcknowledgement(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-brand-border text-brand-teal-deep"
          />
          <span>
            I understand that submitting this form sends an enquiry only and does not create a
            student account or confirmed enrolment. <span className="text-red-600">*</span>
          </span>
        </label>
        {fieldErrors.enquiryAcknowledgement && (
          <p className="text-xs text-red-600">{fieldErrors.enquiryAcknowledgement[0]}</p>
        )}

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
            </Link>
            . <span className="text-red-600">*</span>
          </span>
        </label>
        {fieldErrors.privacyConsent && (
          <p className="text-xs text-red-600">{fieldErrors.privacyConsent[0]}</p>
        )}
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={submitting}>
        {submitting ? 'Submitting Program Enquiry...' : 'Enquire Now'}
      </Button>
    </form>
  );
}

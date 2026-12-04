'use client';

import { AlertCircle, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';

const COUNTRY_CODES = ['+91', '+1', '+44', '+65', '+971', '+61', '+49'];

interface FieldErrors {
  [key: string]: string[] | undefined;
}

export function GeneralContactForm({ sourcePage = '/contact' }: { sourcePage?: string }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState('');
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
      const res = await fetch('/api/v1/enquiries/general', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          countryCode,
          phone,
          organization,
          subject,
          message,
          sourcePage,
          privacyConsent,
          websiteUrlHoneypot: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || 'Unable to submit your message.');
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setSuccessRef(data.referenceId || 'SUBMITTED');
      setFullName('');
      setEmail('');
      setPhone('');
      setOrganization('');
      setSubject('');
      setMessage('');
      setPrivacyConsent(false);
    } catch {
      setErrorMessage('Network error while sending your message. Please try again.');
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
            <p className="font-bold">Message received.</p>
            <p className="mt-1">
              Reference ID: <span className="font-mono font-bold">{successRef}</span>. Our team
              will respond shortly.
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
        <label htmlFor="general-honeypot">Leave blank</label>
        <input
          id="general-honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="general-name" className="block text-sm font-bold text-brand-charcoal">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="general-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="general-email" className="block text-sm font-bold text-brand-charcoal">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="general-email"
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
          <label htmlFor="general-phone" className="block text-sm font-bold text-brand-charcoal">
            Phone Number (Optional)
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
              id="general-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Optional phone"
              className="w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
            />
          </div>
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.phone[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="general-org" className="block text-sm font-bold text-brand-charcoal">
            Organisation (Optional)
          </label>
          <input
            id="general-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Company or organisation"
            className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="general-subject" className="block text-sm font-bold text-brand-charcoal">
          Subject / Reason for Contact <span className="text-red-600">*</span>
        </label>
        <input
          id="general-subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Partnership, mentor inquiry, general question..."
          className="mt-1.5 w-full rounded-lg border border-brand-border bg-white px-3.5 py-2.5 text-sm"
        />
        {fieldErrors.subject && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.subject[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="general-message" className="block text-sm font-bold text-brand-charcoal">
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="general-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can our team assist you?"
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
            for corporate enquiry processing. <span className="text-red-600">*</span>
          </span>
        </label>
        {fieldErrors.privacyConsent && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.privacyConsent[0]}</p>
        )}
      </div>

      <Button type="submit" variant="charcoal" size="lg" disabled={submitting}>
        {submitting ? 'Sending Message...' : 'Send Message'}
      </Button>
    </form>
  );
}

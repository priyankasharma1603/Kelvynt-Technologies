'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { Button } from '@/components/ui/Button';
import type { SiteSettingsDTO } from '@/types';

function SettingsAdminContent() {
  const [settings, setSettings] = useState<SiteSettingsDTO | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    fetch('/api/v1/admin/settings', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then(setSettings)
      .catch(() => {});
  }, []);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setFeedback('');
    try {
      const res = await fetch('/api/v1/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || 'Failed to update site settings.');
        return;
      }
      setSettings(data);
      setFeedback('Corporate site settings updated successfully.');
    } finally {
      setSaving(false);
    }
  }

  if (!settings) {
    return <p className="text-sm text-brand-slate">Loading corporate settings...</p>;
  }

  return (
    <form onSubmit={handleSave} className="max-w-4xl space-y-6 text-xs">
      <div className="space-y-4 rounded-2xl border border-brand-border bg-white p-6 shadow-card">
        <h2 className="text-base font-extrabold text-brand-charcoal">Brand Identity &amp; Copy</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-bold text-brand-charcoal">Company Name</label>
            <input
              value={settings.companyName}
              onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
              className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-bold text-brand-charcoal">Tagline</label>
            <input
              value={settings.tagline}
              onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
              className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
            />
          </div>
        </div>
        <div>
          <label className="block font-bold text-brand-charcoal">Brand Narrative</label>
          <textarea
            rows={2}
            value={settings.brandNarrative}
            onChange={(e) => setSettings({ ...settings, brandNarrative: e.target.value })}
            className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
          />
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-brand-border bg-white p-6 shadow-card">
        <h2 className="text-base font-extrabold text-brand-charcoal">
          Verified Public Contact Information
        </h2>
        <p className="text-brand-slate">
          Only publish verified company email, phone/WhatsApp, address, and social links supplied by
          KELVYNT.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-bold text-brand-charcoal">Official Public Email</label>
            <input
              type="email"
              value={settings.contactInfo.publicEmail}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contactInfo: { ...settings.contactInfo, publicEmail: e.target.value },
                })
              }
              className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-bold text-brand-charcoal">Public Phone</label>
            <input
              value={settings.contactInfo.publicPhone}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contactInfo: { ...settings.contactInfo, publicPhone: e.target.value },
                })
              }
              className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-bold text-brand-charcoal">WhatsApp Number</label>
            <input
              value={settings.contactInfo.publicWhatsApp}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contactInfo: { ...settings.contactInfo, publicWhatsApp: e.target.value },
                })
              }
              className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-bold text-brand-charcoal">Service Area</label>
            <input
              value={settings.contactInfo.serviceArea}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contactInfo: { ...settings.contactInfo, serviceArea: e.target.value },
                })
              }
              className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-bold text-brand-charcoal">Business Address</label>
            <input
              value={settings.contactInfo.businessAddress}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contactInfo: { ...settings.contactInfo, businessAddress: e.target.value },
                })
              }
              className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-bold text-brand-charcoal">Operating Hours</label>
            <input
              value={settings.contactInfo.operatingHours}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contactInfo: { ...settings.contactInfo, operatingHours: e.target.value },
                })
              }
              className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-brand-border bg-white p-6 shadow-card">
        <h2 className="text-base font-extrabold text-brand-charcoal">
          Enquiry Policies &amp; Future Student Portal URL
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-bold text-brand-charcoal">
              Staff Notification Emails (comma separated)
            </label>
            <input
              value={settings.formOptions.notificationRecipients.join(', ')}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  formOptions: {
                    ...settings.formOptions,
                    notificationRecipients: e.target.value
                      .split(',')
                      .map((v) => v.trim())
                      .filter(Boolean),
                  },
                })
              }
              className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-bold text-brand-charcoal">
              Future External Student Portal URL (empty until Phase 2 launches)
            </label>
            <input
              value={settings.formOptions.futureStudentPortalUrl}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  formOptions: {
                    ...settings.formOptions,
                    futureStudentPortalUrl: e.target.value,
                  },
                })
              }
              placeholder="https://learn.kelvynt.com"
              className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-bold text-brand-charcoal">
              Project Service Dropdown Options (one per line)
            </label>
            <textarea
              rows={4}
              value={settings.formOptions.serviceTypes.join('\n')}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  formOptions: {
                    ...settings.formOptions,
                    serviceTypes: e.target.value.split('\n').filter(Boolean),
                  },
                })
              }
              className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-bold text-brand-charcoal">
              Budget Range Options (one per line)
            </label>
            <textarea
              rows={4}
              value={settings.formOptions.budgetRanges.join('\n')}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  formOptions: {
                    ...settings.formOptions,
                    budgetRanges: e.target.value.split('\n').filter(Boolean),
                  },
                })
              }
              className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-6 pt-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.formOptions.requirePhoneOnProjectForm}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  formOptions: {
                    ...settings.formOptions,
                    requirePhoneOnProjectForm: e.target.checked,
                  },
                })
              }
            />
            <span>Require phone number on Project Enquiry form</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.formOptions.requirePhoneOnProgramForm}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  formOptions: {
                    ...settings.formOptions,
                    requirePhoneOnProgramForm: e.target.checked,
                  },
                })
              }
            />
            <span>Require phone number on Program Enquiry form</span>
          </label>
        </div>
      </div>

      {feedback && (
        <p className="font-bold text-brand-teal-deep" role="status">
          {feedback}
        </p>
      )}

      <Button type="submit" size="lg" disabled={saving}>
        {saving ? 'Saving Settings...' : 'Save Corporate Settings'}
      </Button>
    </form>
  );
}

export default function AdminSettingsPage() {
  return (
    <AdminShell
      title="Corporate Site Settings"
      subtitle="Manage brand identity, verified contact details, navigation, and enquiry policies."
      allowedRoles={['Super Admin']}
    >
      {() => <SettingsAdminContent />}
    </AdminShell>
  );
}

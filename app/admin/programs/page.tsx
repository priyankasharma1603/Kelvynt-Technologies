'use client';

import { Eye, Plus } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { ProgramDTO, PublishStatus } from '@/types';

const EMPTY_PROGRAM: Omit<ProgramDTO, '_id'> = {
  slug: '',
  title: '',
  programKind: 'course',
  tagline: '',
  overview: '',
  objectives: [],
  suitableAudience: [],
  careerDomains: [{ group: 'Technology', domains: ['Web Development'] }],
  duration: '',
  deliveryFormat: '',
  schedule: '',
  cohortDates: '',
  sessionPlan: [],
  activities: [],
  expertInteractionNote: '',
  sampleExercise: '',
  inclusions: [],
  prerequisites: '',
  eligibility: '',
  capacity: '',
  enquirySteps: [],
  commercials: {
    feeDisplay: '',
    exclusionsNote: '',
    taxesNote: '',
    paymentSchedule: '',
    scholarshipsNote: '',
    refundPolicy: '',
    approvedForPublic: false,
  },
  faqs: [],
  responsibleDisclaimer:
    'Important Promise: Practical technical learning and career preparation only—does not promise guaranteed jobs, internships, placements, or salary outcomes.',
  futurePortalUrl: '',
  featured: false,
  status: 'draft',
  seoTitle: '',
  metaDescription: '',
};

function ProgramsAdminContent() {
  const [items, setItems] = useState<ProgramDTO[]>([]);
  const [editing, setEditing] = useState<ProgramDTO | null>(null);
  const [feedback, setFeedback] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch('/api/v1/admin/programs', { cache: 'no-store' });
    if (res.ok) setItems(await res.json());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleStatusChange(id: string, status: PublishStatus) {
    const res = await fetch(`/api/v1/admin/programs/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) await load();
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setFeedback('');
    try {
      const url = editing._id
        ? `/api/v1/admin/programs/${editing._id}`
        : '/api/v1/admin/programs';
      const method = editing._id ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || 'Failed to save program.');
        return;
      }
      setEditing(data);
      setFeedback('Program saved successfully.');
      await load();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-brand-slate">
          Manage public Career Development programs, schedules, approved commercials, and FAQs.
        </p>
        <Button type="button" onClick={() => setEditing({ ...EMPTY_PROGRAM })} size="sm">
          <Plus className="h-4 w-4" />
          New Program
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          {items.map((prog) => (
            <div
              key={prog._id || prog.slug}
              className="rounded-xl border border-brand-border bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Badge
                    tone={
                      prog.status === 'published'
                        ? 'teal'
                        : prog.status === 'draft'
                          ? 'citrine'
                          : 'neutral'
                    }
                  >
                    {prog.status}
                  </Badge>
                  <h2 className="mt-2 text-sm font-bold text-brand-charcoal">{prog.title}</h2>
                  <p className="text-xs text-brand-slate">/programs/{prog.slug}</p>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/admin/preview/program/${prog.slug}`}
                    target="_blank"
                    className="rounded-md border border-brand-border px-2.5 py-1 text-xs font-bold text-brand-charcoal"
                  >
                    <Eye className="mr-1 inline h-3.5 w-3.5" />
                    Preview
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(prog);
                      setFeedback('');
                    }}
                    className="rounded-md bg-brand-offwhite px-2.5 py-1 text-xs font-bold text-brand-teal-deep"
                  >
                    Edit
                  </button>
                </div>
              </div>
              {prog._id && (
                <div className="mt-3 flex flex-wrap gap-2 border-t border-brand-border pt-2.5 text-[11px]">
                  {prog.status !== 'published' && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(prog._id!, 'published')}
                      className="font-bold text-brand-teal-deep hover:underline"
                    >
                      Publish
                    </button>
                  )}
                  {prog.status === 'published' && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(prog._id!, 'draft')}
                      className="font-bold text-amber-700 hover:underline"
                    >
                      Unpublish
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card lg:col-span-7">
          {!editing ? (
            <p className="text-sm text-brand-slate">
              Select a program or create a new Career Development offering.
            </p>
          ) : (
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <h2 className="text-lg font-extrabold text-brand-charcoal">
                {editing._id ? `Edit: ${editing.title}` : 'Create Program'}
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-brand-charcoal">Program Title *</label>
                  <input
                    required
                    value={editing.title}
                    onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-brand-charcoal">Slug *</label>
                  <input
                    required
                    value={editing.slug}
                    onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-brand-charcoal">Program Kind</label>
                  <select
                    value={editing.programKind}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        programKind: e.target.value as ProgramDTO['programKind'],
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  >
                    <option value="course">course</option>
                    <option value="career_discovery">career_discovery</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-brand-charcoal">Status</label>
                  <select
                    value={editing.status}
                    onChange={(e) =>
                      setEditing({ ...editing, status: e.target.value as PublishStatus })
                    }
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  >
                    <option value="draft">draft</option>
                    <option value="published">published</option>
                    <option value="archived">archived</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal">Tagline *</label>
                <input
                  required
                  value={editing.tagline}
                  onChange={(e) => setEditing({ ...editing, tagline: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal">Overview *</label>
                <textarea
                  required
                  rows={3}
                  value={editing.overview}
                  onChange={(e) => setEditing({ ...editing, overview: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-brand-charcoal">Duration *</label>
                  <input
                    required
                    value={editing.duration}
                    onChange={(e) => setEditing({ ...editing, duration: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-brand-charcoal">Delivery Format *</label>
                  <input
                    required
                    value={editing.deliveryFormat}
                    onChange={(e) => setEditing({ ...editing, deliveryFormat: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-brand-charcoal">Weekly Schedule *</label>
                  <input
                    required
                    value={editing.schedule}
                    onChange={(e) => setEditing({ ...editing, schedule: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-brand-charcoal">Cohort Dates *</label>
                  <input
                    required
                    value={editing.cohortDates}
                    onChange={(e) => setEditing({ ...editing, cohortDates: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-brand-border bg-brand-offwhite p-4">
                <p className="font-bold text-brand-charcoal">Commercials &amp; Policies</p>
                <input
                  placeholder="Fee display (publish exact fees only once approved)"
                  value={editing.commercials.feeDisplay}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      commercials: { ...editing.commercials, feeDisplay: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-brand-border bg-white px-3 py-2"
                />
                <input
                  placeholder="Refund & cancellation policy"
                  value={editing.commercials.refundPolicy}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      commercials: { ...editing.commercials, refundPolicy: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-brand-border bg-white px-3 py-2"
                />
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editing.commercials.approvedForPublic}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        commercials: {
                          ...editing.commercials,
                          approvedForPublic: e.target.checked,
                        },
                      })
                    }
                  />
                  <span>Final commercial fee schedule approved by leadership</span>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-brand-charcoal">SEO Title *</label>
                  <input
                    required
                    value={editing.seoTitle}
                    onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-brand-charcoal">Meta Description *</label>
                  <input
                    required
                    value={editing.metaDescription}
                    onChange={(e) => setEditing({ ...editing, metaDescription: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
              </div>

              {feedback && <p className="font-bold text-brand-teal-deep">{feedback}</p>}

              <Button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save Program'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminProgramsPage() {
  return (
    <AdminShell
      title="Programs & Career Development"
      subtitle="Manage public program structure, schedules, pilot fees, and disclaimers."
      allowedRoles={['Super Admin', 'Content Editor']}
    >
      {() => <ProgramsAdminContent />}
    </AdminShell>
  );
}

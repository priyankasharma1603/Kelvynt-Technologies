'use client';

import { Eye, Plus } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { PublishStatus, ServiceDTO } from '@/types';

const EMPTY_SERVICE: Omit<ServiceDTO, '_id'> = {
  slug: '',
  title: '',
  category: 'Web Development',
  shortSummary: '',
  valueProposition: '',
  customerProblem: '',
  solutionApproach: '',
  whatWeDeliver: [],
  outsideScope: [],
  deliveryStages: [{ stage: '1. Understand', description: 'Align on requirements and scope.' }],
  technologies: [],
  deliverables: [],
  clientInputsRequired: [],
  faqs: [],
  relatedCaseStudySlugs: [],
  displayOrder: 10,
  featured: false,
  status: 'draft',
  seoTitle: '',
  metaDescription: '',
};

function ServicesAdminContent() {
  const [items, setItems] = useState<ServiceDTO[]>([]);
  const [editing, setEditing] = useState<ServiceDTO | null>(null);
  const [feedback, setFeedback] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch('/api/v1/admin/services', { cache: 'no-store' });
    if (res.ok) setItems(await res.json());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleStatusChange(id: string, status: PublishStatus) {
    const res = await fetch(`/api/v1/admin/services/${id}/status`, {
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
        ? `/api/v1/admin/services/${editing._id}`
        : '/api/v1/admin/services';
      const method = editing._id ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || 'Failed to save service.');
        return;
      }
      setEditing(data);
      setFeedback('Service saved successfully.');
      await load();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-brand-slate">
          Create, edit, preview, publish, unpublish, or archive Technology Service pages.
        </p>
        <Button type="button" onClick={() => setEditing({ ...EMPTY_SERVICE })} size="sm">
          <Plus className="h-4 w-4" />
          New Service
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          {items.map((svc) => (
            <div
              key={svc._id || svc.slug}
              className="rounded-xl border border-brand-border bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Badge
                    tone={
                      svc.status === 'published'
                        ? 'teal'
                        : svc.status === 'draft'
                          ? 'citrine'
                          : 'neutral'
                    }
                  >
                    {svc.status}
                  </Badge>
                  <h2 className="mt-2 text-sm font-bold text-brand-charcoal">{svc.title}</h2>
                  <p className="text-xs text-brand-slate">/services/{svc.slug}</p>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/admin/preview/service/${svc.slug}`}
                    target="_blank"
                    className="rounded-md border border-brand-border px-2.5 py-1 text-xs font-bold text-brand-charcoal hover:border-brand-teal"
                  >
                    <Eye className="mr-1 inline h-3.5 w-3.5" />
                    Preview
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(svc);
                      setFeedback('');
                    }}
                    className="rounded-md bg-brand-offwhite px-2.5 py-1 text-xs font-bold text-brand-teal-deep hover:bg-brand-teal/15"
                  >
                    Edit
                  </button>
                </div>
              </div>
              {svc._id && (
                <div className="mt-3 flex flex-wrap gap-2 border-t border-brand-border pt-2.5 text-[11px]">
                  {svc.status !== 'published' && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(svc._id!, 'published')}
                      className="font-bold text-brand-teal-deep hover:underline"
                    >
                      Publish
                    </button>
                  )}
                  {svc.status === 'published' && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(svc._id!, 'draft')}
                      className="font-bold text-amber-700 hover:underline"
                    >
                      Unpublish (Draft)
                    </button>
                  )}
                  {svc.status !== 'archived' && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(svc._id!, 'archived')}
                      className="font-bold text-brand-slate hover:underline"
                    >
                      Archive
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
              Select an existing service or click &ldquo;New Service&rdquo; to edit details,
              deliverables, and SEO metadata.
            </p>
          ) : (
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <h2 className="text-lg font-extrabold text-brand-charcoal">
                {editing._id ? `Edit: ${editing.title}` : 'Create Service'}
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-brand-charcoal">Title *</label>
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

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block font-bold text-brand-charcoal">Category *</label>
                  <input
                    required
                    value={editing.category}
                    onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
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
                <div>
                  <label className="block font-bold text-brand-charcoal">Display Order</label>
                  <input
                    type="number"
                    value={editing.displayOrder}
                    onChange={(e) =>
                      setEditing({ ...editing, displayOrder: Number(e.target.value || 0) })
                    }
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal">Short Summary *</label>
                <textarea
                  required
                  rows={2}
                  value={editing.shortSummary}
                  onChange={(e) => setEditing({ ...editing, shortSummary: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal">Value Proposition *</label>
                <textarea
                  required
                  rows={2}
                  value={editing.valueProposition}
                  onChange={(e) => setEditing({ ...editing, valueProposition: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-brand-charcoal">Customer Problem *</label>
                  <textarea
                    required
                    rows={3}
                    value={editing.customerProblem}
                    onChange={(e) => setEditing({ ...editing, customerProblem: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-brand-charcoal">Solution Approach *</label>
                  <textarea
                    required
                    rows={3}
                    value={editing.solutionApproach}
                    onChange={(e) => setEditing({ ...editing, solutionApproach: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-brand-charcoal">
                    What We Deliver (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={editing.whatWeDeliver.join('\n')}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        whatWeDeliver: e.target.value.split('\n').filter(Boolean),
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-brand-charcoal">
                    Deliverables (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={editing.deliverables.join('\n')}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        deliverables: e.target.value.split('\n').filter(Boolean),
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal">
                  Technologies (comma separated)
                </label>
                <input
                  value={editing.technologies.join(', ')}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      technologies: e.target.value
                        .split(',')
                        .map((t) => t.trim())
                        .filter(Boolean),
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                />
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

              <div className="flex gap-3">
                <Button type="submit" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Service'}
                </Button>
                {editing.slug && (
                  <Link
                    href={`/admin/preview/service/${editing.slug}`}
                    target="_blank"
                    className="inline-flex items-center rounded-full border border-brand-border px-4 py-2 font-bold text-brand-charcoal"
                  >
                    Preview Draft
                  </Link>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminServicesPage() {
  return (
    <AdminShell
      title="Technology Services Management"
      subtitle="Manage public service categories, deliverables, stages, and SEO metadata."
      allowedRoles={['Super Admin', 'Content Editor']}
    >
      {() => <ServicesAdminContent />}
    </AdminShell>
  );
}

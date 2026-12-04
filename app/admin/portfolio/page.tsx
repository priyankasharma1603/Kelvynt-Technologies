'use client';

import { Eye, Plus } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { PortfolioProjectDTO, PublishStatus } from '@/types';

const EMPTY_PROJECT: Omit<PortfolioProjectDTO, '_id'> = {
  slug: '',
  title: '',
  category: 'Web Development',
  industry: '',
  shortSummary: '',
  challenge: '',
  objectives: [],
  solution: '',
  deliveredScope: [],
  technologies: [],
  projectStatus: 'Completed',
  completionDate: '2026-12',
  entryType: 'capability_blueprint',
  clientPermissionVerified: false,
  clientName: '',
  liveWebsiteUrl: '',
  liveWebsiteAuthorized: false,
  screenshots: [
    {
      url: '/images/blueprint-corporate-platform.svg',
      alt: 'Architecture overview screenshot',
      caption: '',
    },
  ],
  measurableOutcomes: [],
  outcomesVerified: false,
  featured: false,
  status: 'draft',
  seoTitle: '',
  metaDescription: '',
};

function PortfolioAdminContent() {
  const [items, setItems] = useState<PortfolioProjectDTO[]>([]);
  const [editing, setEditing] = useState<PortfolioProjectDTO | null>(null);
  const [feedback, setFeedback] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch('/api/v1/admin/portfolio', { cache: 'no-store' });
    if (res.ok) setItems(await res.json());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleStatusChange(id: string, status: PublishStatus) {
    const res = await fetch(`/api/v1/admin/portfolio/${id}/status`, {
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
        ? `/api/v1/admin/portfolio/${editing._id}`
        : '/api/v1/admin/portfolio';
      const method = editing._id ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || 'Failed to save portfolio item.');
        return;
      }
      setEditing(data);
      setFeedback('Portfolio entry saved.');
      await load();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-brand-slate">
          Publish only approved projects, verified metrics, and permission-granted client claims.
        </p>
        <Button type="button" onClick={() => setEditing({ ...EMPTY_PROJECT })} size="sm">
          <Plus className="h-4 w-4" />
          New Portfolio Entry
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          {items.map((item) => (
            <div
              key={item._id || item.slug}
              className="rounded-xl border border-brand-border bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Badge
                    tone={
                      item.status === 'published'
                        ? 'teal'
                        : item.status === 'draft'
                          ? 'citrine'
                          : 'neutral'
                    }
                  >
                    {item.status}
                  </Badge>
                  <h2 className="mt-2 text-sm font-bold text-brand-charcoal">{item.title}</h2>
                  <p className="text-xs text-brand-slate">
                    {item.entryType === 'client_case_study'
                      ? 'Client Case Study'
                      : 'Reference Blueprint'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/admin/preview/portfolio/${item.slug}`}
                    target="_blank"
                    className="rounded-md border border-brand-border px-2.5 py-1 text-xs font-bold text-brand-charcoal"
                  >
                    <Eye className="mr-1 inline h-3.5 w-3.5" />
                    Preview
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(item);
                      setFeedback('');
                    }}
                    className="rounded-md bg-brand-offwhite px-2.5 py-1 text-xs font-bold text-brand-teal-deep"
                  >
                    Edit
                  </button>
                </div>
              </div>
              {item._id && (
                <div className="mt-3 flex flex-wrap gap-2 border-t border-brand-border pt-2.5 text-[11px]">
                  {item.status !== 'published' && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(item._id!, 'published')}
                      className="font-bold text-brand-teal-deep hover:underline"
                    >
                      Publish
                    </button>
                  )}
                  {item.status === 'published' && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(item._id!, 'draft')}
                      className="font-bold text-amber-700 hover:underline"
                    >
                      Unpublish
                    </button>
                  )}
                  {item.status !== 'archived' && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(item._id!, 'archived')}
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
              Select a portfolio entry to edit challenge, solution, governance flags, media alt
              text, or SEO fields.
            </p>
          ) : (
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <h2 className="text-lg font-extrabold text-brand-charcoal">
                {editing._id ? `Edit: ${editing.title}` : 'Create Portfolio Entry'}
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-brand-charcoal">Project Title *</label>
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
                  <label className="block font-bold text-brand-charcoal">Entry Type</label>
                  <select
                    value={editing.entryType}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        entryType: e.target.value as PortfolioProjectDTO['entryType'],
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  >
                    <option value="capability_blueprint">capability_blueprint</option>
                    <option value="client_case_study">client_case_study</option>
                  </select>
                </div>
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
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-brand-charcoal">Industry *</label>
                  <input
                    required
                    value={editing.industry}
                    onChange={(e) => setEditing({ ...editing, industry: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-brand-charcoal">Completion Date *</label>
                  <input
                    required
                    value={editing.completionDate}
                    onChange={(e) => setEditing({ ...editing, completionDate: e.target.value })}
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

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-brand-charcoal">Client Challenge *</label>
                  <textarea
                    required
                    rows={3}
                    value={editing.challenge}
                    onChange={(e) => setEditing({ ...editing, challenge: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-brand-charcoal">Solution *</label>
                  <textarea
                    required
                    rows={3}
                    value={editing.solution}
                    onChange={(e) => setEditing({ ...editing, solution: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
              </div>

              <div className="space-y-2 rounded-xl border border-brand-border bg-brand-offwhite p-4">
                <p className="font-bold text-brand-charcoal">Publication Permission Governance</p>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editing.clientPermissionVerified}
                    onChange={(e) =>
                      setEditing({ ...editing, clientPermissionVerified: e.target.checked })
                    }
                  />
                  <span>Client name &amp; branding display permission verified</span>
                </label>
                {editing.clientPermissionVerified && (
                  <input
                    placeholder="Approved Client Name"
                    value={editing.clientName || ''}
                    onChange={(e) => setEditing({ ...editing, clientName: e.target.value })}
                    className="w-full rounded-lg border border-brand-border bg-white px-3 py-1.5"
                  />
                )}
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editing.liveWebsiteAuthorized}
                    onChange={(e) =>
                      setEditing({ ...editing, liveWebsiteAuthorized: e.target.checked })
                    }
                  />
                  <span>Public live website URL authorized for display</span>
                </label>
                {editing.liveWebsiteAuthorized && (
                  <input
                    placeholder="https://..."
                    value={editing.liveWebsiteUrl || ''}
                    onChange={(e) => setEditing({ ...editing, liveWebsiteUrl: e.target.value })}
                    className="w-full rounded-lg border border-brand-border bg-white px-3 py-1.5"
                  />
                )}
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editing.outcomesVerified}
                    onChange={(e) =>
                      setEditing({ ...editing, outcomesVerified: e.target.checked })
                    }
                  />
                  <span>Measurable outcomes verified with evidence</span>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-brand-charcoal">
                    Primary Screenshot URL
                  </label>
                  <input
                    value={editing.screenshots[0]?.url || ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        screenshots: [
                          {
                            url: e.target.value,
                            alt: editing.screenshots[0]?.alt || '',
                            caption: editing.screenshots[0]?.caption || '',
                          },
                        ],
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-brand-charcoal">
                    Screenshot Alt Text (Required) *
                  </label>
                  <input
                    required
                    value={editing.screenshots[0]?.alt || ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        screenshots: [
                          {
                            url: editing.screenshots[0]?.url || '',
                            alt: e.target.value,
                            caption: editing.screenshots[0]?.caption || '',
                          },
                        ],
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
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
                {saving ? 'Saving...' : 'Save Portfolio Entry'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminPortfolioPage() {
  return (
    <AdminShell
      title="Portfolio & Case Studies"
      subtitle="Manage client case studies, reference blueprints, approved screenshots, and permission flags."
      allowedRoles={['Super Admin', 'Content Editor']}
    >
      {() => <PortfolioAdminContent />}
    </AdminShell>
  );
}

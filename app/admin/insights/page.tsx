'use client';

import { Eye, Plus } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { InsightArticleDTO, PublishStatus } from '@/types';

const EMPTY_ARTICLE: Omit<InsightArticleDTO, '_id'> = {
  slug: '',
  title: '',
  category: 'Web Engineering',
  excerpt: '',
  body: [''],
  authorName: 'KELVYNT Engineering Editorial',
  authorRole: 'Editorial Team',
  publishedDate: new Date().toISOString().slice(0, 10),
  readingTime: '4 min read',
  coverImageUrl: '/images/insight-web-engineering.svg',
  coverImageAlt: 'Architectural diagram for technical insights article',
  tags: [],
  relatedSlugs: [],
  status: 'draft',
  seoTitle: '',
  metaDescription: '',
  canonicalUrl: '',
  socialImageUrl: '',
};

function InsightsAdminContent() {
  const [items, setItems] = useState<InsightArticleDTO[]>([]);
  const [editing, setEditing] = useState<InsightArticleDTO | null>(null);
  const [feedback, setFeedback] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch('/api/v1/admin/insights', { cache: 'no-store' });
    if (res.ok) setItems(await res.json());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleStatusChange(id: string, status: PublishStatus) {
    const res = await fetch(`/api/v1/admin/insights/${id}/status`, {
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
        ? `/api/v1/admin/insights/${editing._id}`
        : '/api/v1/admin/insights';
      const method = editing._id ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || 'Failed to save article.');
        return;
      }
      setEditing(data);
      setFeedback('Article saved.');
      await load();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-brand-slate">
          Draft, preview, publish, and unpublish Insights articles with full SEO &amp; OG metadata.
        </p>
        <Button type="button" onClick={() => setEditing({ ...EMPTY_ARTICLE })} size="sm">
          <Plus className="h-4 w-4" />
          New Article
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          {items.map((art) => (
            <div
              key={art._id || art.slug}
              className="rounded-xl border border-brand-border bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Badge
                    tone={
                      art.status === 'published'
                        ? 'teal'
                        : art.status === 'draft'
                          ? 'citrine'
                          : 'neutral'
                    }
                  >
                    {art.status}
                  </Badge>
                  <h2 className="mt-2 text-sm font-bold text-brand-charcoal">{art.title}</h2>
                  <p className="text-xs text-brand-slate">
                    {art.category} • {art.publishedDate}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/admin/preview/insight/${art.slug}`}
                    target="_blank"
                    className="rounded-md border border-brand-border px-2.5 py-1 text-xs font-bold text-brand-charcoal"
                  >
                    <Eye className="mr-1 inline h-3.5 w-3.5" />
                    Preview
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(art);
                      setFeedback('');
                    }}
                    className="rounded-md bg-brand-offwhite px-2.5 py-1 text-xs font-bold text-brand-teal-deep"
                  >
                    Edit
                  </button>
                </div>
              </div>
              {art._id && (
                <div className="mt-3 flex flex-wrap gap-2 border-t border-brand-border pt-2.5 text-[11px]">
                  {art.status !== 'published' && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(art._id!, 'published')}
                      className="font-bold text-brand-teal-deep hover:underline"
                    >
                      Publish
                    </button>
                  )}
                  {art.status === 'published' && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(art._id!, 'draft')}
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
              Select an article to edit content, cover image alt text, SEO fields, or status.
            </p>
          ) : (
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <h2 className="text-lg font-extrabold text-brand-charcoal">
                {editing._id ? `Edit: ${editing.title}` : 'New Insight Article'}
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
                  <label className="block font-bold text-brand-charcoal">Author Name *</label>
                  <input
                    required
                    value={editing.authorName}
                    onChange={(e) => setEditing({ ...editing, authorName: e.target.value })}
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

              <div>
                <label className="block font-bold text-brand-charcoal">Excerpt *</label>
                <textarea
                  required
                  rows={2}
                  value={editing.excerpt}
                  onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal">
                  Article Paragraphs (separate paragraphs with blank line) *
                </label>
                <textarea
                  required
                  rows={6}
                  value={editing.body.join('\n\n')}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      body: e.target.value.split(/\n\n+/).filter(Boolean),
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-brand-charcoal">Cover Image URL *</label>
                  <input
                    required
                    value={editing.coverImageUrl}
                    onChange={(e) => setEditing({ ...editing, coverImageUrl: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-brand-charcoal">
                    Cover Image Alt Text *
                  </label>
                  <input
                    required
                    value={editing.coverImageAlt}
                    onChange={(e) => setEditing({ ...editing, coverImageAlt: e.target.value })}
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
                {saving ? 'Saving...' : 'Save Article'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminInsightsPage() {
  return (
    <AdminShell
      title="Insights & Blog Editorial"
      subtitle="Manage draft, preview, publish, and unpublish workflow for Insights articles."
      allowedRoles={['Super Admin', 'Content Editor']}
    >
      {() => <InsightsAdminContent />}
    </AdminShell>
  );
}

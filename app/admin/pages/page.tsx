'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { Button } from '@/components/ui/Button';
import type { SitePageDTO } from '@/types';

function PagesAdminContent() {
  const [pages, setPages] = useState<SitePageDTO[]>([]);
  const [selected, setSelected] = useState<SitePageDTO | null>(null);
  const [feedback, setFeedback] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch('/api/v1/admin/pages', { cache: 'no-store' });
    if (res.ok) {
      const data = (await res.json()) as SitePageDTO[];
      setPages(data);
      if (!selected && data[0]) setSelected(data[0]);
    }
  }, [selected]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setFeedback('');
    try {
      const res = await fetch(`/api/v1/admin/pages/${selected.slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(selected),
      });
      if (!res.ok) {
        const d = await res.json();
        setFeedback(d.error || 'Failed to update page.');
        return;
      }
      setSelected(await res.json());
      setFeedback('Corporate page saved.');
      await load();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-2 lg:col-span-4">
        {pages.map((p) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => {
              setSelected(p);
              setFeedback('');
            }}
            className={`block w-full rounded-xl border p-4 text-left ${
              selected?.slug === p.slug
                ? 'border-brand-charcoal bg-brand-charcoal text-white'
                : 'border-brand-border bg-white text-brand-charcoal'
            }`}
          >
            <p className="text-sm font-bold">{p.title}</p>
            <p className="text-xs opacity-75">/{p.slug}</p>
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card lg:col-span-8">
        {selected && (
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <h2 className="text-lg font-extrabold text-brand-charcoal">
              Edit Page: /{selected.slug}
            </h2>

            <div>
              <label className="block font-bold text-brand-charcoal">Page Title *</label>
              <input
                required
                value={selected.title}
                onChange={(e) => setSelected({ ...selected, title: e.target.value })}
                className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
              />
            </div>

            <div>
              <label className="block font-bold text-brand-charcoal">Hero Headline *</label>
              <input
                required
                value={selected.heroHeadline}
                onChange={(e) => setSelected({ ...selected, heroHeadline: e.target.value })}
                className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
              />
            </div>

            <div>
              <label className="block font-bold text-brand-charcoal">Hero Subheadline *</label>
              <textarea
                rows={2}
                required
                value={selected.heroSubheadline}
                onChange={(e) => setSelected({ ...selected, heroSubheadline: e.target.value })}
                className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
              />
            </div>

            <div className="space-y-3">
              <p className="font-bold text-brand-charcoal">Content Sections</p>
              {selected.bodySections.map((sec, idx) => (
                <div
                  key={idx}
                  className="space-y-2 rounded-xl border border-brand-border bg-brand-offwhite p-4"
                >
                  <input
                    value={sec.heading}
                    onChange={(e) => {
                      const next = [...selected.bodySections];
                      next[idx] = { ...sec, heading: e.target.value };
                      setSelected({ ...selected, bodySections: next });
                    }}
                    className="w-full rounded-lg border border-brand-border bg-white px-3 py-1.5 font-bold"
                  />
                  <textarea
                    rows={3}
                    value={sec.content}
                    onChange={(e) => {
                      const next = [...selected.bodySections];
                      next[idx] = { ...sec, content: e.target.value };
                      setSelected({ ...selected, bodySections: next });
                    }}
                    className="w-full rounded-lg border border-brand-border bg-white px-3 py-1.5"
                  />
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-bold text-brand-charcoal">SEO Title *</label>
                <input
                  required
                  value={selected.seoTitle}
                  onChange={(e) => setSelected({ ...selected, seoTitle: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-brand-charcoal">Meta Description *</label>
                <input
                  required
                  value={selected.metaDescription}
                  onChange={(e) => setSelected({ ...selected, metaDescription: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
                />
              </div>
            </div>

            {feedback && <p className="font-bold text-brand-teal-deep">{feedback}</p>}

            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : 'Save Page'}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function AdminPagesPage() {
  return (
    <AdminShell
      title="Corporate Pages"
      subtitle="Manage About Us, Privacy Policy, and Terms & Conditions copy and SEO metadata."
      allowedRoles={['Super Admin', 'Content Editor']}
    >
      {() => <PagesAdminContent />}
    </AdminShell>
  );
}

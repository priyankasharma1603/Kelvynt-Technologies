'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { Badge } from '@/components/ui/Badge';

interface PreviewPayload {
  kind: string;
  item: Record<string, unknown>;
}

function PreviewViewer() {
  const params = useParams<{ kind: string; slug: string }>();
  const [payload, setPayload] = useState<PreviewPayload | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`/api/v1/admin/preview/${params.kind}/${params.slug}`, { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) throw new Error('Unable to load preview.');
        return (await res.json()) as PreviewPayload;
      })
      .then(setPayload)
      .catch((err) => setError(err instanceof Error ? err.message : 'Preview error'));
  }, [params.kind, params.slug]);

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
        {error}
      </div>
    );
  }

  if (!payload) {
    return <p className="text-sm text-brand-slate">Loading draft preview...</p>;
  }

  const item = payload.item;
  const status = String(item.status || 'draft');
  const title = String(item.title || item.slug || 'Preview');
  const description = String(
    item.valueProposition || item.shortSummary || item.overview || item.excerpt || ''
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900">
        <div>
          <strong>Editorial Preview Mode</strong> — Reviewing{' '}
          <span className="font-mono">
            {payload.kind}/{String(item.slug || '')}
          </span>{' '}
          before publication.
        </div>
        <Badge tone={status === 'published' ? 'teal' : 'citrine'}>Status: {status}</Badge>
      </div>

      <div className="space-y-5 rounded-2xl border border-brand-border bg-white p-8 shadow-card">
        <h2 className="text-2xl font-extrabold text-brand-charcoal">{title}</h2>
        {description && <p className="text-base text-brand-charcoal">{description}</p>}

        <div className="grid gap-4 rounded-xl bg-brand-offwhite p-4 text-xs sm:grid-cols-2">
          <div>
            <span className="font-bold text-brand-slate">SEO Title:</span>
            <p className="mt-1 font-bold text-brand-charcoal">{String(item.seoTitle || '')}</p>
          </div>
          <div>
            <span className="font-bold text-brand-slate">Meta Description:</span>
            <p className="mt-1 text-brand-charcoal">{String(item.metaDescription || '')}</p>
          </div>
        </div>

        <details className="rounded-xl border border-brand-border p-4 text-xs">
          <summary className="cursor-pointer font-bold text-brand-charcoal">
            Inspect Full Structured Record JSON
          </summary>
          <pre className="mt-3 max-h-96 overflow-auto rounded-lg bg-brand-carbon p-4 text-[11px] text-slate-100">
            {JSON.stringify(item, null, 2)}
          </pre>
        </details>
      </div>
    </div>
  );
}

export default function AdminPreviewPage() {
  return (
    <AdminShell
      title="Draft & Pre-Publish Preview"
      subtitle="Verify required content, metadata, and governance flags prior to publishing."
      allowedRoles={['Super Admin', 'Content Editor']}
    >
      {() => <PreviewViewer />}
    </AdminShell>
  );
}

'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { formatDisplayDate } from '@/lib/utils';
import type { ActivityLogDTO } from '@/types';

interface OverviewResponse {
  role: string;
  counts: {
    services: number | null;
    portfolio: number | null;
    programs: number | null;
    insights: number | null;
    enquiriesTotal: number | null;
    enquiriesNew: number | null;
  };
  recentLogs: ActivityLogDTO[];
}

export default function AdminOverviewPage() {
  const [data, setData] = useState<OverviewResponse | null>(null);

  useEffect(() => {
    fetch('/api/v1/admin/overview', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => setData(json))
      .catch(() => {});
  }, []);

  return (
    <AdminShell
      title="Corporate Administration Overview"
      subtitle="Role-scoped control center for KELVYNT public corporate content and enquiries."
    >
      {(admin) => (
        <div className="space-y-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data?.counts.enquiriesTotal !== null && (
              <Link
                href="/admin/enquiries"
                className="rounded-2xl border border-brand-border bg-white p-5 shadow-card hover:border-brand-teal"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-brand-slate">
                  Corporate Enquiries
                </p>
                <p className="mt-2 text-3xl font-extrabold text-brand-charcoal">
                  {data?.counts.enquiriesTotal ?? '—'}
                </p>
                <p className="mt-1 text-xs font-bold text-brand-teal-deep">
                  {data?.counts.enquiriesNew ?? 0} awaiting initial review →
                </p>
              </Link>
            )}

            {data?.counts.services !== null && (
              <Link
                href="/admin/services"
                className="rounded-2xl border border-brand-border bg-white p-5 shadow-card hover:border-brand-teal"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-brand-slate">
                  Technology Services
                </p>
                <p className="mt-2 text-3xl font-extrabold text-brand-charcoal">
                  {data?.counts.services ?? '—'}
                </p>
                <p className="mt-1 text-xs text-brand-slate">Manage service pages &amp; scope →</p>
              </Link>
            )}

            {data?.counts.portfolio !== null && (
              <Link
                href="/admin/portfolio"
                className="rounded-2xl border border-brand-border bg-white p-5 shadow-card hover:border-brand-teal"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-brand-slate">
                  Portfolio &amp; Blueprints
                </p>
                <p className="mt-2 text-3xl font-extrabold text-brand-charcoal">
                  {data?.counts.portfolio ?? '—'}
                </p>
                <p className="mt-1 text-xs text-brand-slate">Manage approved case studies →</p>
              </Link>
            )}

            {data?.counts.programs !== null && (
              <Link
                href="/admin/programs"
                className="rounded-2xl border border-brand-border bg-white p-5 shadow-card hover:border-brand-teal"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-brand-slate">
                  Career Programs
                </p>
                <p className="mt-2 text-3xl font-extrabold text-brand-charcoal">
                  {data?.counts.programs ?? '—'}
                </p>
                <p className="mt-1 text-xs text-brand-slate">Manage pilot pricing &amp; FAQs →</p>
              </Link>
            )}

            {data?.counts.insights !== null && (
              <Link
                href="/admin/insights"
                className="rounded-2xl border border-brand-border bg-white p-5 shadow-card hover:border-brand-teal"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-brand-slate">
                  Insights Articles
                </p>
                <p className="mt-2 text-3xl font-extrabold text-brand-charcoal">
                  {data?.counts.insights ?? '—'}
                </p>
                <p className="mt-1 text-xs text-brand-slate">Draft, preview &amp; publish →</p>
              </Link>
            )}
          </div>

          {admin.role === 'Super Admin' && (
            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-brand-charcoal">
                  Recent Activity Logs
                </h2>
                <Link
                  href="/admin/users"
                  className="text-xs font-bold text-brand-teal-deep hover:underline"
                >
                  View Full Audit Log →
                </Link>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-brand-border text-brand-slate">
                      <th className="py-2 pr-4">Actor</th>
                      <th className="py-2 pr-4">Action</th>
                      <th className="py-2 pr-4">Summary</th>
                      <th className="py-2">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(data?.recentLogs || []).map((log) => (
                      <tr key={log._id} className="border-b border-brand-border/60 last:border-0">
                        <td className="py-2.5 pr-4 font-bold text-brand-charcoal">
                          {log.actorEmail}
                        </td>
                        <td className="py-2.5 pr-4 font-mono text-[11px] text-brand-teal-deep">
                          {log.action}
                        </td>
                        <td className="py-2.5 pr-4 text-brand-charcoal">{log.summary}</td>
                        <td className="py-2.5 text-brand-slate">
                          {formatDisplayDate(log.createdAt)}
                        </td>
                      </tr>
                    ))}
                    {(data?.recentLogs || []).length === 0 && (
                      <tr>
                        <td colSpan={4} className="py-4 text-center text-brand-slate">
                          No activity recorded yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </AdminShell>
  );
}

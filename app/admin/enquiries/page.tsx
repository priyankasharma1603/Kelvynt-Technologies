'use client';

import { Download, Search } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDisplayDate } from '@/lib/utils';
import { ENQUIRY_STATUS_VALUES } from '@/lib/validation/schemas';
import type { EnquiryDTO, EnquiryStatus } from '@/types';

function EnquiriesManagerContent() {
  const [enquiries, setEnquiries] = useState<EnquiryDTO[]>([]);
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchText, setSearchText] = useState('');
  const [selected, setSelected] = useState<EnquiryDTO | null>(null);

  const [editStatus, setEditStatus] = useState<EnquiryStatus>('New');
  const [editAssignedTo, setEditAssignedTo] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editClosedReason, setEditClosedReason] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const loadEnquiries = useCallback(async () => {
    const params = new URLSearchParams();
    if (typeFilter !== 'all') params.set('type', typeFilter);
    if (statusFilter !== 'all') params.set('status', statusFilter);
    if (searchText.trim()) params.set('q', searchText.trim());
    const res = await fetch(`/api/v1/admin/enquiries?${params.toString()}`, {
      cache: 'no-store',
    });
    if (res.ok) {
      const data = (await res.json()) as EnquiryDTO[];
      setEnquiries(data);
    }
  }, [typeFilter, statusFilter, searchText]);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  function openEnquiry(item: EnquiryDTO) {
    setSelected(item);
    setEditStatus(item.status);
    setEditAssignedTo(item.assignedTo || '');
    setEditNotes(item.internalNotes || '');
    setEditClosedReason(item.closedReason || '');
    setFeedback('');
  }

  async function saveUpdate() {
    if (!selected) return;
    setSaving(true);
    setFeedback('');
    try {
      const res = await fetch(`/api/v1/admin/enquiries/${selected._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: editStatus,
          assignedTo: editAssignedTo,
          internalNotes: editNotes,
          closedReason: editClosedReason,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || 'Failed to update enquiry.');
        return;
      }
      setSelected(data);
      setFeedback('Enquiry updated successfully.');
      await loadEnquiries();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-brand-border bg-white p-4">
        <select
          aria-label="Filter by enquiry type"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="rounded-lg border border-brand-border px-3 py-2 text-xs font-bold text-brand-charcoal"
        >
          <option value="all">All Types</option>
          <option value="project">Project</option>
          <option value="general">General</option>
          <option value="college">College / Institutional</option>
          <option value="program">Program</option>
        </select>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-brand-border px-3 py-2 text-xs font-bold text-brand-charcoal"
        >
          <option value="all">All Statuses</option>
          {ENQUIRY_STATUS_VALUES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-slate" />
          <input
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search name, email, organisation..."
            className="w-full rounded-lg border border-brand-border py-2 pl-9 pr-3 text-xs"
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="overflow-hidden rounded-2xl border border-brand-border bg-white shadow-card lg:col-span-7">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-brand-border bg-brand-offwhite text-brand-slate">
                <tr>
                  <th className="px-4 py-3">Enquirer</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.map((item) => (
                  <tr
                    key={item._id}
                    onClick={() => openEnquiry(item)}
                    className={`cursor-pointer border-b border-brand-border/60 transition-colors hover:bg-brand-offwhite ${
                      selected?._id === item._id ? 'bg-brand-teal/10' : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      <p className="font-bold text-brand-charcoal">{item.fullName}</p>
                      <p className="text-brand-slate">{item.email}</p>
                    </td>
                    <td className="px-4 py-3 font-bold capitalize text-brand-charcoal">
                      {item.enquiryType}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        tone={
                          item.status === 'Proposal / Details Sent'
                            ? 'citrine'
                            : item.status === 'New'
                              ? 'teal'
                              : 'neutral'
                        }
                      >
                        {item.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-brand-slate">
                      {formatDisplayDate(item.createdAt)}
                    </td>
                  </tr>
                ))}
                {enquiries.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-brand-slate">
                      No corporate enquiries match the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card lg:col-span-5">
          {!selected ? (
            <p className="text-sm text-brand-slate">
              Select an enquiry from the table to inspect details, download attachments, assign an
              owner, or update its status.
            </p>
          ) : (
            <div className="space-y-4 text-xs">
              <div className="border-b border-brand-border pb-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="charcoal">{selected.enquiryType.toUpperCase()}</Badge>
                  <span className="font-mono text-[11px] text-brand-slate">{selected._id}</span>
                </div>
                <h2 className="mt-2 text-lg font-extrabold text-brand-charcoal">
                  {selected.fullName}
                </h2>
                <p className="text-brand-slate">
                  {selected.email}
                  {selected.phone ? ` • ${selected.countryCode || ''} ${selected.phone}` : ''}
                </p>
                {selected.organization && (
                  <p className="mt-1 font-bold text-brand-charcoal">{selected.organization}</p>
                )}
                <p className="mt-1 text-[11px] text-brand-slate">
                  Source: {selected.sourcePage} • {formatDisplayDate(selected.createdAt)}
                </p>
              </div>

              <div className="space-y-1.5 rounded-xl bg-brand-offwhite p-3.5 text-brand-charcoal">
                {selected.serviceType && (
                  <p>
                    <strong>Service:</strong> {selected.serviceType}
                  </p>
                )}
                {selected.budgetRange && (
                  <p>
                    <strong>Budget:</strong> {selected.budgetRange}
                  </p>
                )}
                {selected.expectedTimeline && (
                  <p>
                    <strong>Timeline:</strong> {selected.expectedTimeline}
                  </p>
                )}
                {selected.collaborationType && (
                  <p>
                    <strong>Collaboration:</strong> {selected.collaborationType}
                  </p>
                )}
                {selected.programTitle && (
                  <p>
                    <strong>Program:</strong> {selected.programTitle}
                  </p>
                )}
                {selected.educationLevel && (
                  <p>
                    <strong>Stage:</strong> {selected.educationLevel}
                  </p>
                )}
                <p className="whitespace-pre-wrap pt-1">
                  <strong>Message / Brief:</strong>
                  <br />
                  {selected.message}
                </p>
              </div>

              {selected.attachment?.storedFileName && (
                <a
                  href={`/api/v1/admin/enquiries/${selected._id}/attachment`}
                  className="inline-flex items-center gap-2 rounded-lg border border-brand-border bg-white px-3 py-2 font-bold text-brand-teal-deep hover:border-brand-teal"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Attachment ({selected.attachment.originalName})</span>
                </a>
              )}

              <div className="space-y-3 border-t border-brand-border pt-4">
                <div>
                  <label className="block font-bold text-brand-charcoal">Status</label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as EnquiryStatus)}
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2 text-xs"
                  >
                    {ENQUIRY_STATUS_VALUES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                {editStatus === 'Closed' && (
                  <div>
                    <label className="block font-bold text-brand-charcoal">
                      Closing Outcome / Reason <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={editClosedReason}
                      onChange={(e) => setEditClosedReason(e.target.value)}
                      placeholder="Completed, onboarded, or not proceeding reason..."
                      className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2 text-xs"
                    />
                  </div>
                )}

                <div>
                  <label className="block font-bold text-brand-charcoal">Assigned Owner</label>
                  <input
                    type="text"
                    value={editAssignedTo}
                    onChange={(e) => setEditAssignedTo(e.target.value)}
                    placeholder="Staff name or email"
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-brand-charcoal">Internal Notes</label>
                  <textarea
                    rows={3}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Follow-up notes for corporate team..."
                    className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2 text-xs"
                  />
                </div>

                {feedback && (
                  <p className="font-bold text-brand-teal-deep" role="status">
                    {feedback}
                  </p>
                )}

                <Button type="button" onClick={saveUpdate} disabled={saving} className="w-full">
                  {saving ? 'Saving Update...' : 'Save Enquiry Update'}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminEnquiriesPage() {
  return (
    <AdminShell
      title="Corporate Enquiries"
      subtitle="Review, assign, and track project, general, institutional, and program enquiries."
      allowedRoles={['Super Admin', 'Enquiry Manager']}
    >
      {() => <EnquiriesManagerContent />}
    </AdminShell>
  );
}

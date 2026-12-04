'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { AdminShell, type SessionAdmin } from '@/components/admin/AdminShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDisplayDate } from '@/lib/utils';
import type { ActivityLogDTO, AdminUserDTO, UserRole } from '@/types';

function UsersAndLogsContent({ currentAdmin }: { currentAdmin: SessionAdmin }) {
  const [users, setUsers] = useState<AdminUserDTO[]>([]);
  const [logs, setLogs] = useState<ActivityLogDTO[]>([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('Content Editor');
  const [feedback, setFeedback] = useState('');

  const loadAll = useCallback(async () => {
    const [uRes, lRes] = await Promise.all([
      fetch('/api/v1/admin/users', { cache: 'no-store' }),
      fetch('/api/v1/admin/logs', { cache: 'no-store' }),
    ]);
    if (uRes.ok) setUsers(await uRes.json());
    if (lRes.ok) setLogs(await lRes.json());
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  async function handleCreateUser(e: FormEvent) {
    e.preventDefault();
    setFeedback('');
    const res = await fetch('/api/v1/admin/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role }),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback(data.error || 'Failed to create admin user.');
      return;
    }
    setName('');
    setEmail('');
    setPassword('');
    setFeedback(`Created admin account for ${data.email} (${data.role}).`);
    await loadAll();
  }

  async function toggleActive(user: AdminUserDTO) {
    const res = await fetch(`/api/v1/admin/users/${user._id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !user.active }),
    });
    if (res.ok) await loadAll();
  }

  return (
    <div className="space-y-8 text-xs">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card lg:col-span-7">
          <h2 className="text-lg font-extrabold text-brand-charcoal">
            Authorized Corporate Staff
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-brand-border text-brand-slate">
                  <th className="py-2 pr-3">Name &amp; Email</th>
                  <th className="py-2 pr-3">Role</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="border-b border-brand-border/60 last:border-0">
                    <td className="py-3 pr-3">
                      <p className="font-bold text-brand-charcoal">{u.name}</p>
                      <p className="text-brand-slate">{u.email}</p>
                    </td>
                    <td className="py-3 pr-3">
                      <Badge tone="charcoal">{u.role}</Badge>
                    </td>
                    <td className="py-3 pr-3">
                      <Badge tone={u.active ? 'teal' : 'neutral'}>
                        {u.active ? 'Active' : 'Disabled'}
                      </Badge>
                    </td>
                    <td className="py-3">
                      {u._id !== currentAdmin.id && (
                        <button
                          type="button"
                          onClick={() => toggleActive(u)}
                          className="font-bold text-brand-teal-deep hover:underline"
                        >
                          {u.active ? 'Disable' : 'Activate'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card lg:col-span-5">
          <h2 className="text-lg font-extrabold text-brand-charcoal">Add Staff Admin Account</h2>
          <form onSubmit={handleCreateUser} className="mt-4 space-y-3.5">
            <div>
              <label className="block font-bold text-brand-charcoal">Full Name *</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-brand-charcoal">Corporate Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-brand-charcoal">
                Strong Initial Password *
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="10+ chars, upper, lower, digit"
                className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-brand-charcoal">Role *</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="mt-1 w-full rounded-lg border border-brand-border px-3 py-2"
              >
                <option value="Content Editor">Content Editor</option>
                <option value="Enquiry Manager">Enquiry Manager</option>
                <option value="Super Admin">Super Admin</option>
              </select>
            </div>
            {feedback && <p className="font-bold text-brand-teal-deep">{feedback}</p>}
            <Button type="submit" className="w-full">
              Create Staff Account
            </Button>
          </form>
        </div>
      </div>

      <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card">
        <h2 className="text-lg font-extrabold text-brand-charcoal">Administrative Activity Logs</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-brand-border text-brand-slate">
                <th className="py-2 pr-4">Actor</th>
                <th className="py-2 pr-4">Role</th>
                <th className="py-2 pr-4">Action</th>
                <th className="py-2 pr-4">Summary</th>
                <th className="py-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log._id} className="border-b border-brand-border/60 last:border-0">
                  <td className="py-2.5 pr-4 font-bold text-brand-charcoal">{log.actorEmail}</td>
                  <td className="py-2.5 pr-4 text-brand-slate">{log.actorRole}</td>
                  <td className="py-2.5 pr-4 font-mono text-[11px] text-brand-teal-deep">
                    {log.action}
                  </td>
                  <td className="py-2.5 pr-4 text-brand-charcoal">{log.summary}</td>
                  <td className="py-2.5 text-brand-slate">{formatDisplayDate(log.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function AdminUsersPage() {
  return (
    <AdminShell
      title="Users & Audit Logs"
      subtitle="Manage role-based staff accounts and inspect administrative audit logs."
      allowedRoles={['Super Admin']}
    >
      {(admin) => <UsersAndLogsContent currentAdmin={admin} />}
    </AdminShell>
  );
}

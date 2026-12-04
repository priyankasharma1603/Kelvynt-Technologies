'use client';

import { AlertCircle, Lock } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { KelvyntLogo } from '@/components/brand/KelvyntLogo';
import { Button } from '@/components/ui/Button';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Authentication failed.');
        return;
      }
      router.push('/admin');
      router.refresh();
    } catch {
      setError('Unable to reach authentication service. Ensure the Express API server is running.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-hero-grid flex min-h-screen flex-col items-center justify-center bg-brand-carbon px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-brand-dark-border bg-brand-charcoal p-8 text-white shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <KelvyntLogo variant="dark-surface" priority />
          <div className="mt-6 flex h-11 w-11 items-center justify-center rounded-xl border border-brand-dark-border bg-brand-carbon text-brand-citrine">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-3 text-xl font-extrabold text-white">Corporate Admin Sign-In</h1>
          <p className="mt-1 text-xs text-brand-slate">
            Authorized staff access only. All actions are audit-logged.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-400/30 bg-red-950/60 p-3.5 text-xs text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-bold text-slate-200">
              Staff Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@kelvynt.com"
              className="mt-1.5 w-full rounded-lg border border-brand-dark-border bg-brand-carbon px-3.5 py-2.5 text-sm text-white placeholder:text-brand-slate"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-bold text-slate-200">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="mt-1.5 w-full rounded-lg border border-brand-dark-border bg-brand-carbon px-3.5 py-2.5 text-sm text-white placeholder:text-brand-slate"
            />
          </div>

          <Button type="submit" variant="primary" className="w-full" disabled={submitting}>
            {submitting ? 'Signing In...' : 'Sign In to Admin'}
          </Button>
        </form>

        <div className="mt-6 border-t border-brand-dark-border pt-4 text-center">
          <Link href="/" className="text-xs font-bold text-brand-teal hover:underline">
            ← Return to Public Corporate Website
          </Link>
        </div>
      </div>
    </div>
  );
}

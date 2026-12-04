'use client';

import {
  BookOpen,
  Briefcase,
  Compass,
  ExternalLink,
  FileText,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { KelvyntLogo } from '@/components/brand/KelvyntLogo';
import { cn } from '@/lib/utils';
import type { UserRole } from '@/types';

export interface SessionAdmin {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  roles: UserRole[];
}

const ADMIN_NAV: NavItem[] = [
  {
    label: 'Overview',
    href: '/admin',
    icon: LayoutDashboard,
    roles: ['Super Admin', 'Content Editor', 'Enquiry Manager'],
  },
  {
    label: 'Enquiries',
    href: '/admin/enquiries',
    icon: Inbox,
    roles: ['Super Admin', 'Enquiry Manager'],
  },
  {
    label: 'IT Services',
    href: '/admin/services',
    icon: Briefcase,
    roles: ['Super Admin', 'Content Editor'],
  },
  {
    label: 'Portfolio',
    href: '/admin/portfolio',
    icon: FolderKanban,
    roles: ['Super Admin', 'Content Editor'],
  },
  {
    label: 'Programs',
    href: '/admin/programs',
    icon: Compass,
    roles: ['Super Admin', 'Content Editor'],
  },
  {
    label: 'Insights',
    href: '/admin/insights',
    icon: BookOpen,
    roles: ['Super Admin', 'Content Editor'],
  },
  {
    label: 'Corporate Pages',
    href: '/admin/pages',
    icon: FileText,
    roles: ['Super Admin', 'Content Editor'],
  },
  {
    label: 'Site Settings',
    href: '/admin/settings',
    icon: Settings,
    roles: ['Super Admin'],
  },
  {
    label: 'Users & Audit Logs',
    href: '/admin/users',
    icon: Users,
    roles: ['Super Admin'],
  },
];

export function AdminShell({
  title,
  subtitle,
  allowedRoles,
  children,
}: {
  title: string;
  subtitle?: string;
  allowedRoles?: UserRole[];
  children: (admin: SessionAdmin) => ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [admin, setAdmin] = useState<SessionAdmin | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/v1/auth/me', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) throw new Error('Unauthorized');
        return (await res.json()) as { user: SessionAdmin };
      })
      .then((data) => {
        if (!active) return;
        setAdmin(data.user);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        router.replace('/admin/login');
      });
    return () => {
      active = false;
    };
  }, [router]);

  async function handleLogout() {
    await fetch('/api/v1/auth/logout', { method: 'POST' });
    router.replace('/admin/login');
  }

  if (loading || !admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-offwhite text-sm text-brand-slate">
        Verifying corporate admin session...
      </div>
    );
  }

  const isAuthorized = !allowedRoles || allowedRoles.includes(admin.role);

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <aside className="w-full shrink-0 border-b border-brand-dark-border bg-brand-carbon text-white lg:w-64 lg:border-b-0 lg:border-r">
        <div className="flex h-16 items-center justify-between border-b border-brand-dark-border px-5">
          <Link href="/admin">
            <KelvyntLogo variant="dark-surface" className="h-8" />
          </Link>
        </div>

        <div className="border-b border-brand-dark-border px-5 py-4">
          <p className="text-xs font-bold text-white">{admin.name}</p>
          <p className="truncate text-[11px] text-brand-slate">{admin.email}</p>
          <span className="mt-2 inline-block rounded-full bg-brand-citrine px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-brand-carbon">
            {admin.role}
          </span>
        </div>

        <nav aria-label="Admin navigation" className="grid gap-1 p-3">
          {ADMIN_NAV.filter((item) => item.roles.includes(admin.role)).map((item) => {
            const Icon = item.icon;
            const active =
              item.href === '/admin' ? pathname === '/admin' : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors',
                  active
                    ? 'bg-brand-citrine text-brand-carbon'
                    : 'text-slate-300 hover:bg-brand-charcoal hover:text-white'
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-brand-dark-border p-3 text-sm">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-300 hover:bg-brand-charcoal hover:text-white"
          >
            <ExternalLink className="h-4 w-4" />
            <span>View Public Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-slate-300 hover:bg-red-950/60 hover:text-red-200"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 bg-brand-offwhite">
        <header className="border-b border-brand-border bg-white px-6 py-5">
          <h1 className="text-2xl font-extrabold text-brand-charcoal">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-brand-slate">{subtitle}</p>}
        </header>

        <div className="p-6">
          {!isAuthorized ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
              Your role (<strong>{admin.role}</strong>) does not have permission to access this
              section.
            </div>
          ) : (
            children(admin)
          )}
        </div>
      </div>
    </div>
  );
}

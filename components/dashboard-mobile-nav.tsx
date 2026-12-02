'use client';

import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import {
  ArrowRight,
  CalendarDays,
  ClipboardList,
  FileCheck2,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  Search,
  UserRound,
  Users,
  ShieldCheck,
  Wallet,
  Flag,
  BarChart3,
  Settings,
  X,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';

type DashboardNavItem = {
  key: string;
  href: string;
  label: string;
  icon:
    | 'dashboard'
    | 'search'
    | 'tuition'
    | 'applications'
    | 'schedule'
    | 'profile'
    | 'verification'
    | 'users'
    | 'payments'
    | 'complaints'
    | 'reports'
    | 'settings';
};

type DashboardMobileNavProps = {
  title: string;
  openLabel: string;
  closeLabel: string;
  items: DashboardNavItem[];
  activeKey: string;
};

const iconMap = {
  dashboard: LayoutDashboard,
  search: Search,
  tuition: ClipboardList,
  applications: MessageSquareText,
  schedule: CalendarDays,
  profile: UserRound,
  verification: FileCheck2,
  users: Users,
  payments: Wallet,
  complaints: Flag,
  reports: BarChart3,
  settings: Settings,
} as const;

export function DashboardMobileNav({
  title,
  openLabel,
  closeLabel,
  items,
  activeKey,
}: DashboardMobileNavProps) {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    document.body.style.overflow = 'hidden';

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', handleEscape);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
      window.clearTimeout(focusTimer);
      trigger?.focus();
    };
  }, [open]);

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab' || !drawerRef.current) return;

    const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-brand-100 bg-white px-4 py-3 shadow-card lg:hidden">
      <div className="min-w-0">
        <p className="text-xs font-bold text-slate-500">{title}</p>
        <p className="mt-0.5 text-sm font-extrabold text-brand-950">
          {items.find((item) => item.key === activeKey)?.label ?? title}
        </p>
      </div>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="workspace-mobile-navigation"
        className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-brand-700 px-4 text-sm font-bold text-white shadow-sm transition hover:bg-brand-800"
      >
        <Menu size={18} />
        {openLabel}
      </button>

      <div
        className={`fixed inset-0 z-[90] lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
        inert={!open}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label={closeLabel}
          onClick={() => setOpen(false)}
          className={`absolute inset-0 h-full w-full bg-slate-950/45 transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          id="workspace-mobile-navigation"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onKeyDown={handleKeyDown}
          className={`absolute right-0 top-0 flex h-[100dvh] w-[min(70vw,420px)] flex-col border-l border-brand-100 bg-[#fbfcf8] shadow-[-20px_0_60px_rgba(7,63,54,0.18)] transition-transform duration-300 ease-out ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex min-h-[72px] items-center justify-between gap-3 border-b border-brand-100 bg-white px-4">
            <div className="min-w-0">
              <p className="text-xs font-bold text-brand-600">{title}</p>
              <p className="mt-0.5 truncate text-base font-extrabold text-brand-950">
                {items.find((item) => item.key === activeKey)?.label ?? title}
              </p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label={closeLabel}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-brand-50 hover:text-brand-900"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-5">
            <div className="flex flex-col gap-2">
              {items.map((item) => {
                const Icon = iconMap[item.icon];
                const active = activeKey === item.key;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[54px] items-center gap-3 rounded-xl px-3.5 text-sm font-bold transition ${
                      active
                        ? 'bg-brand-100 text-brand-950'
                        : 'text-slate-700 hover:bg-brand-50 hover:text-brand-900'
                    }`}
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-brand-700 shadow-sm">
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0 flex-1 leading-6">{item.label}</span>
                    <ArrowRight size={15} className="shrink-0 text-slate-400" />
                  </Link>
                );
              })}
            </div>
          </nav>
        </aside>
      </div>
    </div>
  );
}

import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import {
  BarChart3,
  ClipboardList,
  FileCheck2,
  Flag,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { DashboardMobileNav } from '@/components/dashboard-mobile-nav';
import { WorkspaceHeader } from '@/components/workspace-header';

export type AdminNavKey =
  | 'overview'
  | 'verifications'
  | 'users'
  | 'tuitionRequests'
  | 'payments'
  | 'complaints'
  | 'reports'
  | 'settings';

type AdminShellProps = {
  activeKey: AdminNavKey;
  title: string;
  description: string;
  children: ReactNode;
};

const navigation = [
  { key: 'overview', href: '/admin', iconKey: 'dashboard', icon: LayoutDashboard },
  { key: 'verifications', href: '/admin/verifications', iconKey: 'verification', icon: FileCheck2 },
  { key: 'users', href: '/admin/users', iconKey: 'users', icon: Users },
  { key: 'tuitionRequests', href: '/admin/tuition-requests', iconKey: 'tuition', icon: ClipboardList },
  { key: 'payments', href: '/admin/payments', iconKey: 'payments', icon: Wallet },
  { key: 'complaints', href: '/admin/complaints', iconKey: 'complaints', icon: Flag },
  { key: 'reports', href: '/admin/reports', iconKey: 'reports', icon: BarChart3 },
  { key: 'settings', href: '/admin/settings', iconKey: 'settings', icon: Settings },
] as const;

export async function AdminShell({ activeKey, title, description, children }: AdminShellProps) {
  const t = await getTranslations('admin');
  const navText = await getTranslations('nav');

  return (
    <div className="min-h-screen bg-[#f5f8f5]">
      <WorkspaceHeader badge={t('previewBadge')} />

      <div className="workspace-layout">
        <div className="workspace-sidebar-column hidden lg:block">
          <aside className="workspace-sidebar" aria-label={t('workspaceLabel')}>
            <div className="workspace-sidebar-heading">
              <span className="section-eyebrow">{t('workspaceLabel')}</span>
            </div>

            <nav aria-label={t('workspaceLabel')} className="flex flex-col gap-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = activeKey === item.key;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`dashboard-nav-link ${active ? 'dashboard-nav-link-active' : ''}`}
                  >
                    <Icon size={19} strokeWidth={2} />
                    <span>{t(`nav.${item.key}`)}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="workspace-sidebar-footer">
              <div className="rounded-2xl bg-brand-50 p-4">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-brand-700 shadow-sm">
                  <ShieldCheck size={18} />
                </span>
                <p className="mt-3 text-sm font-extrabold text-brand-950">{t('securityTitle')}</p>
                <p className="mt-1 text-xs leading-6 text-slate-600">{t('securityDescription')}</p>
              </div>
            </div>
          </aside>
        </div>

        <div className="workspace-main">
          <DashboardMobileNav
            title={t('workspaceLabel')}
            openLabel={navText('openMenu')}
            closeLabel={navText('closeMenu')}
            activeKey={activeKey}
            items={navigation.map((item) => ({
              key: item.key,
              href: item.href,
              label: t(`nav.${item.key}`),
              icon: item.iconKey,
            }))}
          />

          <div className="workspace-page-heading">
            <span className="section-eyebrow lg:hidden">{t('workspaceLabel')}</span>
            <h1 className="text-2xl font-extrabold leading-[1.45] text-brand-950 sm:text-3xl">{title}</h1>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">{description}</p>
          </div>

          <div className="mb-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
            <ShieldCheck size={20} className="mt-0.5 shrink-0 text-amber-700" />
            <div>
              <p className="text-sm font-extrabold">{t('previewNoticeTitle')}</p>
              <p className="mt-1 text-xs leading-6 text-amber-900/80 sm:text-sm">{t('previewNoticeDescription')}</p>
            </div>
          </div>

          <main id="main-content" className="min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}

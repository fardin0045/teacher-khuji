import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import {
  CalendarDays,
  ClipboardList,
  FileCheck2,
  LayoutDashboard,
  Search,
  UserRound,
  UserRoundCheck,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { DashboardMobileNav } from '@/components/dashboard-mobile-nav';
import { WorkspaceHeader } from '@/components/workspace-header';

export type TutorNavKey =
  | 'dashboard'
  | 'opportunities'
  | 'applications'
  | 'schedule'
  | 'profile'
  | 'verification';

type TutorShellProps = {
  activeKey: TutorNavKey;
  title: string;
  description: string;
  children: ReactNode;
};

const navigation = [
  { key: 'dashboard', href: '/tutor', icon: LayoutDashboard, iconKey: 'dashboard' },
  { key: 'opportunities', href: '/tutor/opportunities', icon: Search, iconKey: 'search' },
  { key: 'applications', href: '/tutor/applications', icon: ClipboardList, iconKey: 'applications' },
  { key: 'schedule', href: '/tutor/schedule', icon: CalendarDays, iconKey: 'schedule' },
  { key: 'profile', href: '/tutor/profile', icon: UserRound, iconKey: 'profile' },
  { key: 'verification', href: '/tutor/verification', icon: FileCheck2, iconKey: 'verification' },
] as const;

export async function TutorShell({ activeKey, title, description, children }: TutorShellProps) {
  const t = await getTranslations('tutorPortal');
  const navText = await getTranslations('nav');

  return (
    <div className="min-h-screen bg-[#f6f9f6]">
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
                  <UserRoundCheck size={18} />
                </span>
                <p className="mt-3 text-sm font-extrabold text-brand-950">{t('helpTitle')}</p>
                <p className="mt-1 text-xs leading-6 text-slate-600">{t('helpDescription')}</p>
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

          <main id="main-content" className="min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}

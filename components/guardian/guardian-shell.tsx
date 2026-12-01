import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import {
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  MessageSquareText,
  UserRound,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { SiteHeader } from '@/components/site-header';

type GuardianNavKey = 'dashboard' | 'tuition' | 'applications' | 'bookings' | 'profile';

type GuardianShellProps = {
  activeKey: GuardianNavKey;
  title: string;
  description: string;
  children: ReactNode;
};

const navigation = [
  { key: 'dashboard', href: '/guardian', icon: LayoutDashboard },
  { key: 'tuition', href: '/guardian/tuition', icon: ClipboardList },
  { key: 'applications', href: '/guardian/applications', icon: MessageSquareText },
  { key: 'bookings', href: '/guardian/bookings', icon: CalendarDays },
  { key: 'profile', href: '/guardian/profile', icon: UserRound },
] as const;

export async function GuardianShell({ activeKey, title, description, children }: GuardianShellProps) {
  const t = await getTranslations('guardian');

  return (
    <>
      <SiteHeader />
      <div className="min-h-[calc(100vh-76px)] bg-[#f6f9f6]">
        <div className="page-shell py-6 sm:py-8 lg:py-10">
          <div className="mb-6 flex flex-col gap-2 sm:mb-8">
            <span className="section-eyebrow">{t('workspaceLabel')}</span>
            <h1 className="text-2xl font-extrabold leading-[1.45] text-brand-950 sm:text-3xl">{title}</h1>
            <p className="max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">{description}</p>
          </div>

          <div className="grid min-w-0 gap-5 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-7">
            <aside className="hidden lg:block">
              <div className="sticky top-24 rounded-3xl border border-brand-100 bg-white p-3 shadow-card">
                <p className="px-3 pb-3 pt-2 text-xs font-extrabold uppercase tracking-[0.12em] text-slate-400">{t('menuTitle')}</p>
                <nav aria-label={t('menuTitle')} className="flex flex-col gap-1">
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
                <div className="mt-4 rounded-2xl bg-brand-50 p-4">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-brand-700 shadow-sm">
                    <UserRound size={18} />
                  </span>
                  <p className="mt-3 text-sm font-extrabold text-brand-950">{t('helpTitle')}</p>
                  <p className="mt-1 text-xs leading-6 text-slate-600">{t('helpDescription')}</p>
                </div>
              </div>
            </aside>

            <div className="min-w-0">
              <nav aria-label={t('menuTitle')} className="mb-4 flex gap-2 overflow-x-auto pb-2 lg:hidden">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const active = activeKey === item.key;
                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`mobile-dashboard-link ${active ? 'mobile-dashboard-link-active' : ''}`}
                    >
                      <Icon size={16} />
                      <span>{t(`nav.${item.key}`)}</span>
                    </Link>
                  );
                })}
              </nav>
              <main className="min-w-0">{children}</main>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

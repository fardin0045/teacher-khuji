import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ClipboardList,
  FileCheck2,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Search,
  UserRound,
  Video,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { TutorShell } from '@/components/tutor/tutor-shell';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'tutorPortal' });
  return { title: t('dashboardTitle'), robots: { index: false, follow: false } };
}

export default async function TutorDashboardPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('tutorPortal');

  const actions = [
    { key: 'opportunities', href: '/tutor/opportunities', icon: Search, tone: 'bg-[#eef6ff] text-[#47769a]' },
    { key: 'profile', href: '/tutor/profile', icon: UserRound, tone: 'bg-brand-50 text-brand-700' },
    { key: 'verification', href: '/tutor/verification', icon: ShieldCheck, tone: 'bg-[#fff7e4] text-[#9a7418]' },
    { key: 'schedule', href: '/tutor/schedule', icon: CalendarDays, tone: 'bg-[#f2effb] text-[#7563a7]' },
  ] as const;

  const setupItems = [
    { key: 'setupProfile', icon: UserRound },
    { key: 'addEducation', icon: GraduationCap },
    { key: 'chooseSubjects', icon: BookOpen },
    { key: 'addTeachingAreas', icon: MapPin },
    { key: 'addVideo', icon: Video },
    { key: 'reviewVerification', icon: FileCheck2 },
  ] as const;

  return (
    <TutorShell
      activeKey="dashboard"
      title={t('dashboardTitle')}
      description={t('dashboardDescription')}
    >
      <div className="space-y-5">
        <section className="relative overflow-hidden rounded-3xl bg-brand-950 p-5 text-white shadow-soft sm:p-7 lg:p-8">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[38px] border-brand-800/70" />
          <div className="relative max-w-2xl">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-brand-100">
              {t('previewBadge')}
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-[1.45] sm:text-3xl">{t('welcomeTitle')}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/75 sm:text-base">{t('welcomeDescription')}</p>
            <Link href="/tutor/register" className="button-gold mt-6 min-h-12 px-5">
              <GraduationCap size={18} />
              {t('completeProfile')}
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        <section className="rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="section-eyebrow">{t('setupEyebrow')}</span>
              <h2 className="mt-2 text-xl font-extrabold text-brand-950">{t('setupTitle')}</h2>
              <p className="mt-1 max-w-2xl text-sm leading-7 text-slate-600">{t('setupDescription')}</p>
            </div>
            <Link href="/tutor/register" className="inline-flex min-h-10 items-center gap-2 self-start rounded-xl px-3 text-sm font-bold text-brand-700 transition hover:bg-brand-50">
              {t('startSetup')} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {setupItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.key} className="flex min-h-[76px] items-center gap-3 rounded-2xl border border-slate-100 bg-[#fbfcfa] p-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-brand-700 shadow-sm">
                    <Icon size={19} />
                  </span>
                  <span className="text-sm font-bold leading-6 text-slate-700">{t(item.key)}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <div className="mb-3">
            <span className="section-eyebrow">{t('actionsEyebrow')}</span>
            <h2 className="mt-2 text-xl font-extrabold text-brand-950">{t('actionsTitle')}</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {actions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.key}
                  href={action.href}
                  className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-card transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft sm:p-5"
                >
                  <span className={`grid h-11 w-11 place-items-center rounded-xl ${action.tone}`}>
                    <Icon size={21} />
                  </span>
                  <h3 className="mt-4 text-base font-extrabold text-brand-950">{t(`${action.key}ActionTitle`)}</h3>
                  <p className="mt-1 min-h-[48px] text-sm leading-6 text-slate-600">{t(`${action.key}ActionText`)}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand-700">
                    {t('openSection')} <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-amber-700">
            <ClipboardList size={20} />
          </span>
          <div>
            <h2 className="text-sm font-extrabold text-amber-950">{t('previewNoticeTitle')}</h2>
            <p className="mt-1 text-sm leading-7 text-amber-900/80">{t('previewNoticeDescription')}</p>
          </div>
        </section>
      </div>
    </TutorShell>
  );
}


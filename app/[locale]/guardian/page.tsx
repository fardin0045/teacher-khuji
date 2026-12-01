import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  ArrowRight,
  BookOpenCheck,
  CalendarCheck,
  ClipboardList,
  HeartHandshake,
  Search,
  ShieldCheck,
  UserRoundPlus,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { GuardianShell } from '@/components/guardian/guardian-shell';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'guardian' });
  return { title: t('dashboardTitle'), robots: { index: false, follow: false } };
}

export default async function GuardianDashboardPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('guardian');

  const actions = [
    { key: 'postTuition', href: '/guardian/tuition/new', icon: ClipboardList, tone: 'bg-[#eaf5ef] text-brand-700' },
    { key: 'findTutors', href: '/tutors', icon: Search, tone: 'bg-[#eef3fb] text-[#456d9a]' },
    { key: 'manageRequests', href: '/guardian/tuition', icon: BookOpenCheck, tone: 'bg-[#fff6df] text-[#9a7418]' },
  ] as const;

  return (
    <GuardianShell activeKey="dashboard" title={t('dashboardTitle')} description={t('dashboardDescription')}>
      <div className="mb-5 flex flex-col gap-3 rounded-3xl border border-[#dcece3] bg-white p-4 shadow-card sm:p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-amber-50 text-amber-700">
            <ShieldCheck size={22} />
          </span>
          <div>
            <p className="text-sm font-extrabold text-brand-950">{t('previewTitle')}</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">{t('previewDescription')}</p>
          </div>
        </div>
        <span className="inline-flex w-fit shrink-0 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800">{t('previewBadge')}</span>
      </div>

      <section className="overflow-hidden rounded-3xl bg-brand-950 p-5 text-white shadow-soft sm:p-7 lg:p-8">
        <div className="relative grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-brand-100">
              <HeartHandshake size={15} /> {t('welcomeEyebrow')}
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-[1.45] sm:text-3xl">{t('welcomeTitle')}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/75 sm:text-base">{t('welcomeDescription')}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/guardian/tuition/new" className="button-gold min-h-[52px] justify-center px-5">
                <ClipboardList size={18} /> {t('postTuition')} <ArrowRight size={17} />
              </Link>
              <Link href="/tutors" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15">
                <Search size={18} /> {t('findTutors')}
              </Link>
            </div>
          </div>
          <div className="relative hidden h-36 w-36 place-items-center rounded-full border border-white/15 bg-white/[0.07] md:grid lg:mr-5 lg:h-44 lg:w-44">
            <div className="grid h-24 w-24 place-items-center rounded-[2rem] bg-gold-400 text-brand-950 shadow-lg lg:h-28 lg:w-28">
              <BookOpenCheck size={48} strokeWidth={1.6} />
            </div>
            <span className="absolute -bottom-1 -left-4 grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand-700 shadow-lg"><CalendarCheck size={23} /></span>
          </div>
        </div>
      </section>

      <section className="mt-7" aria-labelledby="guardian-actions-title">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <span className="section-eyebrow">{t('quickActionsEyebrow')}</span>
            <h2 id="guardian-actions-title" className="mt-2 text-xl font-extrabold text-brand-950 sm:text-2xl">{t('quickActionsTitle')}</h2>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.key} href={action.href} className="group flex min-h-[148px] flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft focus-visible:outline-offset-4">
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${action.tone}`}><Icon size={21} /></span>
                <span className="mt-4 flex items-center justify-between gap-3 text-base font-extrabold text-brand-950">
                  {t(action.key)} <ArrowRight size={17} className="shrink-0 text-brand-600 transition group-hover:translate-x-1" />
                </span>
                <span className="mt-1 text-sm leading-6 text-slate-500">{t(`${action.key}Description`)}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-7 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="section-eyebrow">{t('requestsEyebrow')}</span>
              <h2 className="mt-2 text-xl font-extrabold text-brand-950">{t('recentRequestsTitle')}</h2>
            </div>
            <Link href="/guardian/tuition" className="inline-flex min-h-10 items-center gap-1 rounded-lg px-2 text-sm font-bold text-brand-700 hover:bg-brand-50">
              {t('viewAll')} <ArrowRight size={15} />
            </Link>
          </div>
          <div className="mt-5 rounded-2xl border border-dashed border-brand-200 bg-[#fbfdfb] px-5 py-8 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700"><ClipboardList size={24} /></span>
            <h3 className="mt-4 text-base font-extrabold text-brand-950">{t('noRequestsTitle')}</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-600">{t('noRequestsDescription')}</p>
            <Link href="/guardian/tuition/new" className="button-primary mt-5 min-h-11 px-5">{t('createFirstRequest')} <ArrowRight size={16} /></Link>
          </div>
        </div>

        <aside className="rounded-3xl border border-brand-100 bg-[#eef7f1] p-5 sm:p-6">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-brand-700 shadow-sm"><ShieldCheck size={22} /></span>
          <h2 className="mt-4 text-lg font-extrabold text-brand-950">{t('safetyTitle')}</h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">{t('safetyDescription')}</p>
          <ul className="mt-4 space-y-3 text-sm font-semibold leading-6 text-brand-900">
            <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />{t('safetyPointOne')}</li>
            <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />{t('safetyPointTwo')}</li>
            <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />{t('safetyPointThree')}</li>
          </ul>
        </aside>
      </section>

      <section className="mt-7 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-100 text-brand-800"><UserRoundPlus size={22} /></span>
          <div>
            <h2 className="text-lg font-extrabold text-brand-950">{t('gettingStartedTitle')}</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">{t('gettingStartedDescription')}</p>
          </div>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {(['setupProfile', 'postFirstRequest', 'reviewApplicants'] as const).map((key, index) => (
            <div key={key} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-sm font-extrabold text-brand-700 shadow-sm">{index + 1}</span>
              <p className="pt-1 text-sm font-bold leading-6 text-slate-700">{t(key)}</p>
            </div>
          ))}
        </div>
      </section>
    </GuardianShell>
  );
}

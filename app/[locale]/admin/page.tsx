import { getLocale, getTranslations, setRequestLocale } from 'next-intl/server';
import { Activity, ArrowRight, ClipboardList, FileCheck2, MessageSquareWarning, ShieldCheck, Users } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { AdminShell } from '@/components/admin/admin-shell';

type PageProps = { params: Promise<{ locale: string }> };

const metrics = [
  { key: 'pendingVerifications', value: '12', icon: FileCheck2, tone: 'bg-amber-50 text-amber-700' },
  { key: 'openTuitionRequests', value: '08', icon: ClipboardList, tone: 'bg-sky-50 text-sky-700' },
  { key: 'registeredUsers', value: '246', icon: Users, tone: 'bg-emerald-50 text-emerald-700' },
  { key: 'openComplaints', value: '03', icon: MessageSquareWarning, tone: 'bg-rose-50 text-rose-700' },
] as const;

const queue = [
  { id: 'TK-V-1024', nameKey: 'queueTutorOne', kindKey: 'queueCredentialReview', statusKey: 'queuePending', href: '/admin/verifications' },
  { id: 'TK-V-1025', nameKey: 'queueTutorTwo', kindKey: 'queueIdentityReview', statusKey: 'queuePending', href: '/admin/verifications' },
  { id: 'TK-R-2081', nameKey: 'queueRequestOne', kindKey: 'queueRequestLocation', statusKey: 'queueNew', href: '/admin/tuition-requests' },
];

export default async function AdminOverviewPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('admin');
  const localeForNumbers = await getLocale();
  const numberFormatter = new Intl.NumberFormat(localeForNumbers === 'bn' ? 'bn-BD' : 'en-US');

  return (
    <AdminShell activeKey="overview" title={t('overviewTitle')} description={t('overviewDescription')}>
      <section className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <article key={metric.key} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${metric.tone}`}><Icon size={21} /></span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-extrabold text-slate-500">{t('sampleLabel')}</span>
              </div>
              <p className="mt-4 text-2xl font-extrabold tabular-nums text-brand-950 sm:text-3xl">{numberFormatter.format(Number(metric.value))}</p>
              <p className="mt-1 text-sm font-semibold text-slate-600">{t(`metrics.${metric.key}`)}</p>
            </article>
          );
        })}
      </section>

      <div className="mt-5 grid min-w-0 gap-5 2xl:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)]">
        <section className="min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <span className="section-eyebrow">{t('attentionEyebrow')}</span>
              <h2 className="mt-1 text-lg font-extrabold text-brand-950 sm:text-xl">{t('attentionTitle')}</h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-extrabold text-amber-800"><Activity size={14} /> {t('sampleLabel')}</span>
          </div>
          <div className="divide-y divide-slate-100">
            {queue.map((item) => (
              <div key={item.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><ClipboardList size={19} /></span>
                  <div className="min-w-0">
                    <p className="break-words text-sm font-extrabold text-brand-950">{t(item.nameKey)}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">{t(item.kindKey)}</p>
                    <p className="mt-1 text-[11px] font-bold text-slate-400">{item.id}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-extrabold text-amber-800">{t(item.statusKey)}</span>
                  <Link href={item.href} className="inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-extrabold text-brand-700 hover:bg-brand-50">{t('reviewQueue')} <ArrowRight size={15} /></Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="rounded-3xl border border-brand-100 bg-[#eef7f1] p-5 sm:p-6">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-brand-700 shadow-sm"><ShieldCheck size={22} /></span>
          <h2 className="mt-4 text-lg font-extrabold text-brand-950">{t('adminPrinciplesTitle')}</h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">{t('adminPrinciplesDescription')}</p>
          <ul className="mt-4 space-y-3 text-sm font-semibold leading-6 text-brand-900">
            {(['principleOne', 'principleTwo', 'principleThree'] as const).map((key) => (
              <li key={key} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />{t(key)}</li>
            ))}
          </ul>
          <Link href="/admin/settings" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-brand-200 bg-white px-4 text-sm font-extrabold text-brand-800 transition hover:bg-brand-50">{t('reviewSettings')} <ArrowRight size={15} /></Link>
        </aside>
      </div>

      <section className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="section-eyebrow">{t('shortcutsEyebrow')}</span>
            <h2 className="mt-1 text-lg font-extrabold text-brand-950 sm:text-xl">{t('shortcutsTitle')}</h2>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {([
            ['verifications', '/admin/verifications', FileCheck2],
            ['users', '/admin/users', Users],
            ['tuitionRequests', '/admin/tuition-requests', ClipboardList],
            ['complaints', '/admin/complaints', MessageSquareWarning],
          ] as const).map(([key, href, Icon]) => (
            <Link key={key} href={href} className="group flex min-h-[104px] items-center gap-3 rounded-2xl border border-slate-200 p-4 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><Icon size={20} /></span>
              <span className="min-w-0 flex-1 text-sm font-extrabold text-brand-950">{t(`nav.${key}`)}</span>
              <ArrowRight size={16} className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-brand-700" />
            </Link>
          ))}
        </div>
      </section>
    </AdminShell>
  );
}


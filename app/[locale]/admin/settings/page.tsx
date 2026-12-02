import { setRequestLocale, getTranslations } from 'next-intl/server';
import { BookOpen, Globe2, LockKeyhole, ShieldCheck } from 'lucide-react';
import { AdminShell } from '@/components/admin/admin-shell';

type PageProps = { params: Promise<{ locale: string }> };

export default async function AdminSettingsPage({ params }: PageProps) {
  const { locale } = await params; setRequestLocale(locale);
  const t = await getTranslations('admin');

  return (
    <AdminShell activeKey="settings" title={t('settingsTitle')} description={t('settingsDescription')}>
      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><BookOpen size={21} /></span>
            <div><h2 className="text-lg font-extrabold text-brand-950">{t('settings.platformTitle')}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{t('settings.platformDescription')}</p></div>
          </div>
          <dl className="mt-5 divide-y divide-slate-100">
            {(['platformName', 'operatingArea', 'languages'] as const).map((key) => (
              <div key={key} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-4">
                <dt className="text-sm font-bold text-slate-500">{t(`settings.${key}`)}</dt>
                <dd className="text-sm font-extrabold leading-6 text-brand-950">{t(`settings.${key}Value`)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-2 flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-xs font-bold text-slate-500"><Globe2 size={16} /> {t('settings.notConfigured')}</div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><ShieldCheck size={21} /></span>
            <div><h2 className="text-lg font-extrabold text-brand-950">{t('settings.verificationTitle')}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{t('settings.verificationDescription')}</p></div>
          </div>
          <ul className="mt-5 space-y-3">
            {(['identityCheck', 'academicCheck', 'teachingReview'] as const).map((key) => (
              <li key={key} className="flex items-start gap-3 rounded-xl border border-slate-100 p-3.5">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"><ShieldCheck size={14} /></span>
                <span className="text-sm font-bold leading-6 text-slate-700">{t(`settings.${key}`)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:col-span-2 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-700"><LockKeyhole size={21} /></span>
            <div><h2 className="text-lg font-extrabold text-brand-950">{t('settings.privacyTitle')}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{t('settings.privacyDescription')}</p></div>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {(['privacyItemOne', 'privacyItemTwo', 'privacyItemThree'] as const).map((key, index) => (
              <div key={key} className="rounded-2xl bg-slate-50 p-4">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-xs font-extrabold text-brand-700 shadow-sm">{index + 1}</span>
                <p className="mt-3 text-sm font-semibold leading-7 text-slate-700">{t(`settings.${key}`)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AdminShell>
  );
}

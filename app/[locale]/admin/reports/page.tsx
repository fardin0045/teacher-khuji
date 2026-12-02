import { setRequestLocale, getLocale, getTranslations } from 'next-intl/server';
import { BarChart3, FileCheck2, Info } from 'lucide-react';
import { AdminShell } from '@/components/admin/admin-shell';

type PageProps = { params: Promise<{ locale: string }> };

export default async function AdminReportsPage({ params }: PageProps) {
  const { locale } = await params; setRequestLocale(locale);
  const t = await getTranslations('admin');
  const localeForNumbers = await getLocale();
  const numberFormatter = new Intl.NumberFormat(localeForNumbers === 'bn' ? 'bn-BD' : 'en-US');
  const placementStages = [
    { key: 'stageNew', value: '46', width: '92%' },
    { key: 'stageMatching', value: '32', width: '64%' },
    { key: 'stageTrial', value: '18', width: '36%' },
    { key: 'stagePlaced', value: '11', width: '22%' },
  ] as const;
  const verificationStages = [
    { key: 'pending', value: '12', width: '60%' },
    { key: 'inReview', value: '5', width: '25%' },
    { key: 'completed', value: '3', width: '15%' },
  ] as const;

  return (
    <AdminShell activeKey="reports" title={t('reportsTitle')} description={t('reportsDescription')}>
      <div className="mb-5 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><BarChart3 size={20} /></span>
        <div className="min-w-0 flex-1"><p className="text-sm font-extrabold text-brand-950">{t('reports.sampleOnly')}</p><p className="mt-1 text-xs leading-5 text-slate-500">{t('sampleLabel')}</p></div>
        <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[11px] font-extrabold text-amber-800">{t('previewBadge')}</span>
      </div>

      <div className="grid min-w-0 gap-5 xl:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky-50 text-sky-700"><BarChart3 size={21} /></span>
            <div><h2 className="text-lg font-extrabold text-brand-950">{t('reports.placementTitle')}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{t('reports.placementDescription')}</p></div>
          </div>
          <div className="mt-6 space-y-5">
            {placementStages.map((stage) => (
              <div key={stage.key}>
                <div className="mb-2 flex items-center justify-between gap-3 text-sm"><span className="font-bold text-slate-700">{t(`reports.${stage.key}`)}</span><span className="font-extrabold tabular-nums text-brand-950">{numberFormatter.format(Number(stage.value))}</span></div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-brand-600" style={{ width: stage.width }} /></div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><FileCheck2 size={21} /></span>
            <div><h2 className="text-lg font-extrabold text-brand-950">{t('reports.verificationTitle')}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{t('reports.verificationDescription')}</p></div>
          </div>
          <div className="mt-6 space-y-5">
            {verificationStages.map((stage) => (
              <div key={stage.key}>
                <div className="mb-2 flex items-center justify-between gap-3 text-sm"><span className="font-bold text-slate-700">{t(`reports.${stage.key}`)}</span><span className="font-extrabold tabular-nums text-brand-950">{numberFormatter.format(Number(stage.value))}</span></div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-emerald-600" style={{ width: stage.width }} /></div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="mt-5 flex items-start gap-3 rounded-2xl border border-sky-100 bg-sky-50 p-4 sm:p-5">
        <Info size={20} className="mt-0.5 shrink-0 text-sky-700" />
        <div><h2 className="text-sm font-extrabold text-sky-950">{t('reports.noteTitle')}</h2><p className="mt-1 text-sm leading-7 text-sky-900/80">{t('reports.noteDescription')}</p></div>
      </section>
    </AdminShell>
  );
}

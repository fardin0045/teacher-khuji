import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ClipboardList, Plus, Search } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { GuardianShell } from '@/components/guardian/guardian-shell';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'guardian' });
  return { title: t('tuitionPageTitle'), robots: { index: false, follow: false } };
}

export default async function GuardianTuitionPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('guardian');

  return (
    <GuardianShell activeKey="tuition" title={t('tuitionPageTitle')} description={t('tuitionPageDescription')}>
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><ClipboardList size={22} /></span>
            <div>
              <h2 className="text-lg font-extrabold text-brand-950">{t('tuitionListTitle')}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">{t('tuitionListDescription')}</p>
            </div>
          </div>
          <Link href="/guardian/tuition/new" className="button-primary min-h-11 shrink-0 px-4"><Plus size={17} />{t('postTuition')}</Link>
        </div>

        <div className="mt-7 rounded-2xl border border-dashed border-brand-200 bg-[#fbfdfb] px-5 py-10 text-center sm:py-14">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-700"><Search size={27} /></span>
          <h3 className="mt-5 text-xl font-extrabold text-brand-950">{t('noRequestsTitle')}</h3>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-slate-600">{t('tuitionEmptyDescription')}</p>
          <Link href="/guardian/tuition/new" className="button-primary mt-6 min-h-12 px-6">{t('createFirstRequest')} <Plus size={17} /></Link>
        </div>
        <p className="mt-4 text-xs leading-6 text-slate-500">{t('dataConnectionNote')}</p>
      </section>
    </GuardianShell>
  );
}

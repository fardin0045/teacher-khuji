import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, GraduationCap, UsersRound } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { BrandLogo } from '@/components/brand-logo';
import { SiteHeader } from '@/components/site-header';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'registerChoice' });
  return { title: t('pageTitle'), robots: { index: false, follow: false } };
}

export default async function RegisterPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('registerChoice');

  return (
    <>
      <SiteHeader />
      <main className="min-h-[calc(100vh-76px)] bg-[#f6f9f6] px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <Link href="/" className="inline-flex"><BrandLogo /></Link>
            <span className="section-eyebrow mt-7">{t('eyebrow')}</span>
            <h1 className="mt-3 text-2xl font-extrabold leading-[1.45] text-brand-950 sm:text-3xl">{t('pageTitle')}</h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">{t('pageDescription')}</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Link href="/guardian/register" className="group rounded-3xl border border-brand-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft sm:p-8">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-700"><UsersRound size={28} /></span>
              <h2 className="mt-5 text-xl font-extrabold text-brand-950">{t('guardianTitle')}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">{t('guardianDescription')}</p>
              <span className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-brand-700">{t('guardianButton')} <ArrowRight size={17} className="transition group-hover:translate-x-1" /></span>
            </Link>
            <Link href="/tutor/register" className="group rounded-3xl border border-brand-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft sm:p-8">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-100 text-brand-800"><GraduationCap size={28} /></span>
              <h2 className="mt-5 text-xl font-extrabold text-brand-950">{t('tutorTitle')}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">{t('tutorDescription')}</p>
              <span className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-brand-700">{t('tutorButton')} <ArrowRight size={17} className="transition group-hover:translate-x-1" /></span>
            </Link>
          </div>
          <p className="mt-6 text-center text-xs leading-6 text-slate-500">{t('previewNotice')}</p>
        </div>
      </main>
    </>
  );
}

import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft, GraduationCap } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { BrandLogo } from '@/components/brand-logo';
import { SiteHeader } from '@/components/site-header';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'tutorRegistration' });
  return { title: t('pageTitle'), robots: { index: false, follow: false } };
}

export default async function TutorRegistrationPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('tutorRegistration');
  return (
    <>
      <SiteHeader />
      <main className="grid min-h-[calc(100vh-76px)] place-items-center bg-[#f6f9f6] px-4 py-10">
        <section className="w-full max-w-xl rounded-3xl border border-brand-100 bg-white p-6 text-center shadow-card sm:p-10">
          <Link href="/" className="mx-auto inline-flex"><BrandLogo /></Link>
          <span className="mx-auto mt-8 grid h-16 w-16 place-items-center rounded-2xl bg-gold-100 text-brand-800"><GraduationCap size={30} /></span>
          <h1 className="mt-5 text-2xl font-extrabold text-brand-950">{t('pageTitle')}</h1>
          <p className="mt-3 text-sm leading-7 text-slate-600">{t('pageDescription')}</p>
          <Link href="/register" className="button-primary mt-7 min-h-12 px-6"><ArrowLeft size={17} />{t('back')}</Link>
        </section>
      </main>
    </>
  );
}

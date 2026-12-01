import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SiteHeader } from '@/components/site-header';
import { BrandLogo } from '@/components/brand-logo';
import { GuardianRegistrationForm } from '@/components/guardian/guardian-registration-form';
import { Link } from '@/i18n/navigation';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'guardianRegistration' });
  return { title: t('pageTitle'), robots: { index: false, follow: false } };
}

export default async function GuardianRegistrationPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('guardianRegistration');

  return (
    <>
      <SiteHeader />
      <main className="min-h-[calc(100vh-76px)] bg-[#f6f9f6] px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-2xl">
          <Link href="/" className="inline-flex min-h-10 items-center rounded-lg px-2 text-sm font-bold text-brand-700 hover:bg-brand-50">{t('backHome')}</Link>
          <div className="mb-6 mt-5 text-center">
            <Link href="/" className="inline-flex"><BrandLogo /></Link>
            <span className="mx-auto mt-6 grid h-14 w-14 place-items-center rounded-2xl bg-gold-100 text-brand-800"><span className="text-2xl font-extrabold">১</span></span>
            <h1 className="mt-4 text-2xl font-extrabold leading-[1.45] text-brand-950 sm:text-3xl">{t('pageTitle')}</h1>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-slate-600">{t('pageDescription')}</p>
          </div>
          <GuardianRegistrationForm />
        </div>
      </main>
    </>
  );
}

import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { BrandLogo } from '@/components/brand-logo';
import { ArrowLeft, LockKeyhole } from 'lucide-react';

type AccountPageProps = { params: Promise<{ locale: string }> };

export default async function LoginPage({ params }: AccountPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('account');

  return (
    <main className="grid min-h-screen place-items-center bg-[#f3f8f4] px-4 py-12">
      <section className="w-full max-w-lg rounded-3xl border border-brand-100 bg-white p-7 text-center shadow-soft sm:p-10">
        <Link href="/" className="mx-auto inline-flex">
          <BrandLogo />
        </Link>
        <span className="mx-auto mt-9 grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-700">
          <LockKeyhole size={28} />
        </span>
        <h1 className="mt-6 text-2xl font-extrabold text-brand-950">
          {t('loginTitle')}
        </h1>
        <p className="mt-3 text-sm leading-7 text-slate-600">{t('title')}</p>
        <p className="mt-2 text-sm leading-7 text-slate-500">
          {t('description')}
        </p>
        <Link href="/" className="button-primary mt-8 w-full">
          <ArrowLeft size={17} />
          {t('backHome')}
        </Link>
      </section>
    </main>
  );
}

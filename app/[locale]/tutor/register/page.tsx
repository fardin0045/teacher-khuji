import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft, GraduationCap } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { SiteHeader } from '@/components/site-header';
import { TutorRegistrationForm } from '@/components/tutor/tutor-registration-form';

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
      <main className="min-h-[calc(100vh-76px)] bg-[#f5f8f5] px-4 py-7 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-6xl">
          <Link href="/register" className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-bold text-brand-700 transition hover:bg-white hover:text-brand-900">
            <ArrowLeft size={17} /> {t('back')}
          </Link>

          <div className="mx-auto mt-5 max-w-5xl">
            <header className="mb-8 rounded-[28px] border border-brand-100 bg-white px-5 py-7 text-center shadow-[0_10px_30px_rgba(7,63,54,0.045)] sm:px-8 sm:py-9">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#fff5d6] text-brand-800 ring-1 ring-inset ring-[#f2e4b5]">
                <GraduationCap size={29} strokeWidth={1.8} />
              </span>
              <p className="section-eyebrow mt-5">{t('steps.personal')}</p>
              <h1 className="mt-2 text-2xl font-extrabold leading-[1.4] tracking-tight text-brand-950 sm:text-3xl lg:text-4xl">
                {t('pageTitle')}
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
                {t('pageDescription')}
              </p>
            </header>

            <TutorRegistrationForm />
          </div>
        </div>
      </main>
    </>
  );
}

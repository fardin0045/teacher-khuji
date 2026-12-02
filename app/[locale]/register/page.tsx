import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  ArrowRight,
  BookOpenCheck,
  CalendarCheck2,
  GraduationCap,
  MapPinned,
  ShieldCheck,
  UsersRound,
  Video,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { SiteHeader } from '@/components/site-header';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'registerChoice' });
  return { title: t('pageTitle'), robots: { index: false, follow: false } };
}

const guardianFeatures = [
  { key: 'guardianFeature1', icon: MapPinned },
  { key: 'guardianFeature2', icon: ShieldCheck },
  { key: 'guardianFeature3', icon: CalendarCheck2 },
] as const;

const tutorFeatures = [
  { key: 'tutorFeature1', icon: UsersRound },
  { key: 'tutorFeature2', icon: BookOpenCheck },
  { key: 'tutorFeature3', icon: Video },
] as const;

export default async function RegisterPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('registerChoice');

  return (
    <>
      <SiteHeader />
      <main className="relative min-h-[calc(100vh-76px)] overflow-hidden bg-[#f6f9f6] px-4 py-10 sm:py-14 lg:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-brand-100/70" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -left-36 h-[28rem] w-[28rem] rounded-full bg-brand-50/70 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <header className="mx-auto max-w-3xl text-center">
            <span className="section-eyebrow">{t('eyebrow')}</span>
            <h1 className="mt-3 text-3xl font-extrabold leading-[1.35] tracking-tight text-brand-950 sm:text-4xl lg:text-[2.65rem]">
              {t('pageTitle')}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-8 text-slate-600 sm:text-base">
              {t('pageDescription')}
            </p>
          </header>

          <div className="mt-9 grid items-stretch gap-5 lg:mt-12 lg:grid-cols-2 lg:gap-6">
            <Link
              href="/guardian/register"
              aria-label={t('guardianCardAction')}
              className="group relative flex h-full min-h-[410px] flex-col overflow-hidden rounded-[28px] border border-[#d9e9df] bg-white p-6 shadow-[0_12px_36px_rgba(7,63,54,0.06)] transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-[0_22px_52px_rgba(7,63,54,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500 sm:p-8 lg:p-9"
            >
              <div aria-hidden="true" className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#edf8f1] transition-transform duration-500 group-hover:scale-110" />
              <div className="relative flex items-start justify-between gap-4">
                <span className="grid h-[68px] w-[68px] shrink-0 place-items-center rounded-[22px] bg-[#e8f5ed] text-brand-700 ring-1 ring-inset ring-[#d7eadf]">
                  <UsersRound size={32} strokeWidth={1.8} />
                </span>
                <span className="rounded-full border border-[#dcebe1] bg-white/85 px-3.5 py-2 text-[11px] font-extrabold tracking-[0.08em] text-brand-700">
                  {t('guardianKicker')}
                </span>
              </div>

              <div className="relative mt-7">
                <h2 className="text-[1.55rem] font-extrabold leading-[1.4] text-brand-950 sm:text-[1.75rem]">
                  {t('guardianTitle')}
                </h2>
                <p className="mt-3 max-w-lg text-[15px] leading-8 text-slate-600">
                  {t('guardianDescription')}
                </p>
              </div>

              <ul className="relative mt-6 space-y-3.5">
                {guardianFeatures.map(({ key, icon: Icon }) => (
                  <li key={key} className="flex items-start gap-3 text-sm font-medium leading-7 text-slate-700">
                    <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#eef7f1] text-brand-700">
                      <Icon size={15} strokeWidth={2} />
                    </span>
                    <span>{t(key)}</span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-auto pt-8">
                <span className="flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl bg-brand-700 px-5 text-sm font-extrabold text-white shadow-[0_10px_22px_rgba(16,100,81,0.16)] transition group-hover:bg-brand-800">
                  {t('guardianCardAction')}
                  <ArrowRight size={19} className="shrink-0 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>

            <Link
              href="/tutor/register"
              aria-label={t('tutorCardAction')}
              className="group relative flex h-full min-h-[410px] flex-col overflow-hidden rounded-[28px] border border-[#eee3c5] bg-white p-6 shadow-[0_12px_36px_rgba(7,63,54,0.06)] transition duration-300 hover:-translate-y-1 hover:border-[#e5c86f] hover:shadow-[0_22px_52px_rgba(7,63,54,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500 sm:p-8 lg:p-9"
            >
              <div aria-hidden="true" className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#fff7df] transition-transform duration-500 group-hover:scale-110" />
              <div className="relative flex items-start justify-between gap-4">
                <span className="grid h-[68px] w-[68px] shrink-0 place-items-center rounded-[22px] bg-[#fff6d9] text-[#87620b] ring-1 ring-inset ring-[#f2e4b5]">
                  <GraduationCap size={34} strokeWidth={1.8} />
                </span>
                <span className="rounded-full border border-[#f0e5c8] bg-white/85 px-3.5 py-2 text-[11px] font-extrabold tracking-[0.08em] text-[#87620b]">
                  {t('tutorKicker')}
                </span>
              </div>

              <div className="relative mt-7">
                <h2 className="text-[1.55rem] font-extrabold leading-[1.4] text-brand-950 sm:text-[1.75rem]">
                  {t('tutorTitle')}
                </h2>
                <p className="mt-3 max-w-lg text-[15px] leading-8 text-slate-600">
                  {t('tutorDescription')}
                </p>
              </div>

              <ul className="relative mt-6 space-y-3.5">
                {tutorFeatures.map(({ key, icon: Icon }) => (
                  <li key={key} className="flex items-start gap-3 text-sm font-medium leading-7 text-slate-700">
                    <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#fff8e7] text-[#87620b]">
                      <Icon size={15} strokeWidth={2} />
                    </span>
                    <span>{t(key)}</span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-auto pt-8">
                <span className="flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl bg-[#f4c64f] px-5 text-sm font-extrabold text-brand-950 shadow-[0_10px_22px_rgba(199,151,34,0.16)] transition group-hover:bg-[#f0bc35]">
                  {t('tutorCardAction')}
                  <ArrowRight size={19} className="shrink-0 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>

          <p className="mx-auto mt-7 max-w-3xl text-center text-xs leading-7 text-slate-500 sm:text-sm">
            {t('pageFootnote')}
          </p>
        </div>
      </main>
    </>
  );
}

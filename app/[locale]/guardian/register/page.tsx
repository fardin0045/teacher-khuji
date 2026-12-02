import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft, CalendarCheck2, Search, ShieldCheck, UsersRound } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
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

  const benefits = [
    { icon: Search, text: t('sidePoint1') },
    { icon: UsersRound, text: t('sidePoint2') },
    { icon: CalendarCheck2, text: t('sidePoint3') },
  ];

  return (
    <>
      <SiteHeader />
      <main className="min-h-[calc(100vh-76px)] bg-[#f5f8f5] px-4 py-7 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-6xl">
          <Link href="/register" className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-bold text-brand-700 transition hover:bg-white hover:text-brand-900">
            <ArrowLeft size={17} /> {t('changeAccountType')}
          </Link>

          <div className="mt-5 grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
            <aside className="overflow-hidden rounded-[28px] border border-[#dcebe1] bg-white shadow-[0_12px_34px_rgba(7,63,54,0.055)]">
              <div className="relative overflow-hidden bg-[#eaf5ed] px-6 py-7 sm:px-8 sm:py-9">
                <div aria-hidden="true" className="absolute -right-16 -top-20 h-56 w-56 rounded-full border-[28px] border-white/35" />
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-white text-brand-700 shadow-sm">
                  <UsersRound size={27} />
                </span>
                <p className="section-eyebrow relative mt-6">{t('eyebrow')}</p>
                <h1 className="relative mt-2 text-2xl font-extrabold leading-[1.45] text-brand-950 sm:text-3xl">
                  {t('sideTitle')}
                </h1>
                <p className="relative mt-3 text-sm leading-8 text-slate-600 sm:text-base">
                  {t('sideDescription')}
                </p>
              </div>

              <div className="space-y-5 px-6 py-6 sm:px-8 sm:py-8">
                <p className="text-sm font-extrabold text-brand-950">{t('formTitle')}</p>
                <ul className="space-y-4">
                  {benefits.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-start gap-3 text-sm leading-7 text-slate-700">
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                        <Icon size={17} />
                      </span>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-2xl border border-brand-100 bg-brand-50/70 p-4">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-brand-950">
                    <ShieldCheck size={18} className="text-brand-700" /> {t('sidePrivacyTitle')}
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{t('sidePrivacyDescription')}</p>
                </div>
              </div>
            </aside>

            <section aria-label={t('formTitle')} className="min-w-0">
              <div className="mb-4 px-1">
                <h2 className="text-xl font-extrabold text-brand-950 sm:text-2xl">{t('pageTitle')}</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">{t('pageDescription')}</p>
              </div>
              <GuardianRegistrationForm />
            </section>
          </div>
        </div>
      </main>
    </>
  );
}

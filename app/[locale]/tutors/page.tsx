import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft, BookOpen, GraduationCap, MapPin, Search, UsersRound } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { BrandLogo } from '@/components/brand-logo';
import { SiteHeader } from '@/components/site-header';

const subjectKeys = ['math', 'physics', 'chemistry', 'biology', 'english', 'bangla', 'ict', 'accounting'] as const;
const classKeys = ['primary', 'junior', 'secondary', 'higherSecondary', 'admission'] as const;
const areaKeys = ['santosh', 'kagmari', 'sabalia', 'biswasBetka', 'akurTakur', 'victoriaRoad'] as const;

type SubjectKey = (typeof subjectKeys)[number];
type ClassKey = (typeof classKeys)[number];
type AreaKey = (typeof areaKeys)[number];

type RouteParams = {
  params: Promise<{ locale: string }>;
};

type PageProps = RouteParams & {
  searchParams: Promise<{
    subject?: string | string[];
    classLevel?: string | string[];
    area?: string | string[];
  }>;
};

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function isAllowed<T extends readonly string[]>(value: string | undefined, allowed: T): value is T[number] {
  return value !== undefined && (allowed as readonly string[]).includes(value);
}

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'tutorResults' });
  return { title: t('pageTitle'), robots: { index: false, follow: true } };
}

export default async function TutorResultsPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const query = await searchParams;
  const rawSubject = firstValue(query.subject);
  const rawClass = firstValue(query.classLevel);
  const rawArea = firstValue(query.area);

  const subject: SubjectKey | undefined = isAllowed(rawSubject, subjectKeys) ? rawSubject : undefined;
  const classLevel: ClassKey | undefined = isAllowed(rawClass, classKeys) ? rawClass : undefined;
  const area: AreaKey | undefined = isAllowed(rawArea, areaKeys) ? rawArea : undefined;

  const t = await getTranslations('tutorResults');
  const subjectText = await getTranslations('search.subjects');
  const classText = await getTranslations('search.classes');
  const areaText = await getTranslations('search.areas');

  const filters: { key: string; value: string }[] = [];
  if (subject) filters.push({ key: t('subjectLabel'), value: subjectText(subject) });
  if (classLevel) filters.push({ key: t('classLabel'), value: classText(classLevel) });
  if (area) filters.push({ key: t('areaLabel'), value: areaText(area) });

  return (
    <>
      <SiteHeader />
      <main className="min-h-[calc(100vh-76px)] bg-[#F8FAF7]">
        <section className="page-shell py-10 sm:py-14">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm font-bold text-brand-700 transition hover:bg-brand-50 hover:text-brand-950">
            <ArrowLeft size={17} />
            {t('backHome')}
          </Link>

          <div className="mt-6 max-w-3xl">
            <span className="section-eyebrow">{t('eyebrow')}</span>
            <h1 className="mt-3 text-3xl font-extrabold leading-[1.35] tracking-[-0.025em] text-brand-950 sm:text-4xl">{t('title')}</h1>
            <p className="mt-3 text-base leading-8 text-slate-600">{t('description')}</p>
          </div>

          {filters.length > 0 && (
            <section aria-labelledby="selected-filters-title" className="mt-8 rounded-2xl border border-brand-100 bg-white p-5 shadow-card sm:p-6">
              <div className="flex items-center gap-2 text-brand-900">
                <Search size={18} />
                <h2 id="selected-filters-title" className="text-base font-extrabold">{t('filtersTitle')}</h2>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {filters.map((filter) => (
                  <span key={filter.key} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-brand-50 px-3.5 py-2 text-sm text-brand-900">
                    <span className="font-semibold text-brand-700">{filter.key}:</span>
                    <span className="font-bold">{filter.value}</span>
                  </span>
                ))}
              </div>
            </section>
          )}

          <section className="mx-auto mt-8 max-w-4xl rounded-3xl border border-brand-100 bg-white px-6 py-10 text-center shadow-soft sm:px-10 sm:py-14" aria-labelledby="empty-state-title">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-700">
              <UsersRound size={30} strokeWidth={1.8} />
            </span>
            <h2 id="empty-state-title" className="mt-6 text-2xl font-extrabold leading-[1.4] text-brand-950 sm:text-3xl">{t('emptyTitle')}</h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-8 text-slate-600">{t('emptyDescription')}</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/#find-tutors" className="button-secondary min-h-[52px] px-6">
                <Search size={18} />
                {t('changeSearch')}
              </Link>
              <Link href="/register" className="button-primary min-h-[52px] px-6">
                <GraduationCap size={19} />
                {t('becomeTutor')}
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-500">
              <span className="inline-flex items-center gap-2"><MapPin size={16} />{t('location')}</span>
              <span className="inline-flex items-center gap-2"><BookOpen size={16} />{t('honestNotice')}</span>
            </div>
          </section>
        </section>
      </main>
      <footer className="border-t border-brand-950/10 bg-white">
        <div className="page-shell flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <BrandLogo />
          <p className="text-sm leading-6 text-slate-500">{t('footerNote')}</p>
        </div>
      </footer>
    </>
  );
}

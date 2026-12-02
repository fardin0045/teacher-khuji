import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { BookOpen, GraduationCap, Layers3, MapPin, Search, ShieldCheck } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { SiteHeader } from '@/components/site-header';

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const subjectOptions = ['math', 'physics', 'chemistry', 'biology', 'english', 'bangla', 'ict', 'accounting'] as const;
const classOptions = ['primary', 'junior', 'secondary', 'higherSecondary', 'admission'] as const;
const areaOptions = ['santosh', 'kagmari', 'sabalia', 'biswasBetka', 'akurTakur', 'victoriaRoad'] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'tutorResults' });
  return { title: t('pageTitle'), description: t('description') };
}

export default async function TutorsPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  const query = searchParams ? await searchParams : {};
  setRequestLocale(locale);

  const t = await getTranslations('tutorResults');
  const search = await getTranslations('search');
  const firstValue = (value: string | string[] | undefined) =>
    Array.isArray(value) ? value[0] ?? '' : value ?? '';

  const requestedSubject = firstValue(query.subject);
  const requestedClass = firstValue(query.classLevel);
  const requestedArea = firstValue(query.area);

  const subject = subjectOptions.includes(requestedSubject as (typeof subjectOptions)[number]) ? requestedSubject : '';
  const classLevel = classOptions.includes(requestedClass as (typeof classOptions)[number]) ? requestedClass : '';
  const area = areaOptions.includes(requestedArea as (typeof areaOptions)[number]) ? requestedArea : '';

  const selectedFilters = [
    { label: t('subjectLabel'), value: subject ? search(`subjects.${subject}`) : t('notSelected') },
    { label: t('classLabel'), value: classLevel ? search(`classes.${classLevel}`) : t('notSelected') },
    { label: t('areaLabel'), value: area ? search(`areas.${area}`) : t('notSelected') },
  ];

  return (
    <>
      <SiteHeader />
      <main className="min-h-[calc(100vh-76px)] bg-[#f7faf7]">
        <section className="border-b border-brand-100 bg-white py-9 sm:py-12">
          <div className="page-shell">
            <span className="section-eyebrow">{t('eyebrow')}</span>
            <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <h1 className="text-2xl font-extrabold leading-[1.45] text-brand-950 sm:text-3xl">{t('title')}</h1>
                <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-base">{t('description')}</p>
              </div>
              <span className="inline-flex min-h-10 items-center gap-2 self-start rounded-full bg-brand-50 px-4 text-sm font-bold text-brand-800 sm:self-auto">
                <MapPin size={16} /> {t('location')}
              </span>
            </div>
          </div>
        </section>

        <div className="page-shell grid gap-6 py-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:py-10">
          <section id="search-form" className="h-fit rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700"><Search size={21} /></span>
              <div>
                <h2 className="text-lg font-extrabold text-brand-950">{t('filtersTitle')}</h2>
                <p className="text-sm leading-6 text-slate-500">{search('subtitle')}</p>
              </div>
            </div>

            <form action={`/${locale}/tutors`} method="get" className="mt-5 space-y-4">
              <label className="block">
                <span className="form-label flex items-center gap-2"><BookOpen size={16} /> {t('subjectLabel')}</span>
                <select name="subject" defaultValue={subject} className="form-control">
                  <option value="">{search('subjectPlaceholder')}</option>
                  {subjectOptions.map((key) => <option key={key} value={key}>{search(`subjects.${key}`)}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="form-label flex items-center gap-2"><Layers3 size={16} /> {t('classLabel')}</span>
                <select name="classLevel" defaultValue={classLevel} className="form-control">
                  <option value="">{search('classPlaceholder')}</option>
                  {classOptions.map((key) => <option key={key} value={key}>{search(`classes.${key}`)}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="form-label flex items-center gap-2"><MapPin size={16} /> {t('areaLabel')}</span>
                <select name="area" defaultValue={area} className="form-control">
                  <option value="">{search('areaPlaceholder')}</option>
                  {areaOptions.map((key) => <option key={key} value={key}>{search(`areas.${key}`)}</option>)}
                </select>
              </label>
              <button type="submit" className="button-primary min-h-[52px] w-full">
                <Search size={18} /> {search('searchButton')}
              </button>
            </form>
          </section>

          <section className="min-w-0">
            <div className="rounded-3xl border border-brand-100 bg-brand-50/70 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-brand-700 shadow-sm"><ShieldCheck size={20} /></span>
                <div>
                  <h2 className="text-base font-extrabold text-brand-950">{t('honestNotice')}</h2>
                  <p className="mt-1 text-sm leading-7 text-slate-600">{t('footerNote')}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {selectedFilters.map((filter) => (
                  <div key={filter.label} className="rounded-2xl border border-white bg-white/90 p-3.5">
                    <p className="text-xs font-bold text-slate-500">{filter.label}</p>
                    <p className="mt-1 break-words text-sm font-extrabold text-brand-950">{filter.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-3xl border border-slate-200 bg-white px-5 py-10 text-center shadow-card sm:px-8 sm:py-14">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-700"><GraduationCap size={31} /></span>
              <h2 className="mt-5 text-xl font-extrabold leading-[1.45] text-brand-950 sm:text-2xl">{t('emptyTitle')}</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">{t('emptyDescription')}</p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/#find-tutors" className="button-secondary min-h-12 px-5">{t('changeSearch')}</Link>
                <Link href="/tutor/register" className="button-primary min-h-12 px-5">{t('becomeTutor')}</Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

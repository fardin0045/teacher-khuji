import { useLocale, useTranslations } from 'next-intl';
import { BookOpen, ChevronDown, Layers3, MapPin, Search } from 'lucide-react';

const subjectOptions = [
  'math',
  'physics',
  'chemistry',
  'biology',
  'english',
  'bangla',
  'ict',
  'accounting',
] as const;

const classOptions = ['primary', 'junior', 'secondary', 'higherSecondary', 'admission'] as const;
const areaOptions = ['santosh', 'kagmari', 'sabalia', 'biswasBetka', 'akurTakur', 'victoriaRoad'] as const;

export function TutorSearch() {
  const t = useTranslations('search');
  const locale = useLocale();

  return (
    <section id="find-tutors" className="relative z-10 -mt-8 scroll-mt-28 px-4 sm:-mt-10">
      <div className="page-shell">
        <form action={`/${locale}/tutors`} method="get" className="search-panel">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-base font-bold text-brand-900">{t('title')}</p>
              <p className="mt-1 text-sm leading-6 text-slate-500">{t('subtitle')}</p>
            </div>
            <span className="hidden shrink-0 rounded-full bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-800 sm:inline-flex">
              {t('locationTag')}
            </span>
          </div>

          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
            <label htmlFor="subject" className="search-field">
              <span className="flex items-center gap-2 text-sm font-bold text-brand-800">
                <BookOpen size={17} strokeWidth={2.1} />
                {t('subjectLabel')}
              </span>
              <span className="relative mt-1 block">
                <select id="subject" name="subject" defaultValue="" className="search-select">
                  <option value="">{t('subjectPlaceholder')}</option>
                  {subjectOptions.map((value) => (
                    <option key={value} value={value}>{t(`subjects.${value}`)}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-slate-500" size={17} />
              </span>
            </label>

            <label htmlFor="classLevel" className="search-field">
              <span className="flex items-center gap-2 text-sm font-bold text-brand-800">
                <Layers3 size={17} strokeWidth={2.1} />
                {t('classLabel')}
              </span>
              <span className="relative mt-1 block">
                <select id="classLevel" name="classLevel" defaultValue="" className="search-select">
                  <option value="">{t('classPlaceholder')}</option>
                  {classOptions.map((value) => (
                    <option key={value} value={value}>{t(`classes.${value}`)}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-slate-500" size={17} />
              </span>
            </label>

            <label htmlFor="area" className="search-field">
              <span className="flex items-center gap-2 text-sm font-bold text-brand-800">
                <MapPin size={17} strokeWidth={2.1} />
                {t('areaLabel')}
              </span>
              <span className="relative mt-1 block">
                <select id="area" name="area" defaultValue="" className="search-select">
                  <option value="">{t('areaPlaceholder')}</option>
                  {areaOptions.map((value) => (
                    <option key={value} value={value}>{t(`areas.${value}`)}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-slate-500" size={17} />
              </span>
            </label>

            <button type="submit" className="button-primary min-h-[62px] md:min-w-[154px]">
              <Search size={19} strokeWidth={2.3} />
              {t('searchButton')}
            </button>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-500">{t('searchNote')}</p>
        </form>
      </div>
    </section>
  );
}

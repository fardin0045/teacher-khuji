'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  MapPin,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';

const subjectKeys = ['math', 'physics', 'chemistry', 'biology', 'english', 'bangla', 'ict', 'accounting'] as const;
const classKeys = ['primary', 'junior', 'secondary', 'higherSecondary', 'admission'] as const;
const areaKeys = ['santosh', 'kagmari', 'sabalia', 'biswasBetka', 'akurTakur', 'victoriaRoad'] as const;

type TuitionDraft = {
  learnerLevel: string;
  curriculum: string;
  subjects: string[];
  tutoringMode: string;
  tutorGender: string;
  area: string;
  daysPerWeek: string;
  preferredTime: string;
  sessionLength: string;
  monthlyBudget: string;
  guardianName: string;
  phone: string;
  notes: string;
};

const initialDraft: TuitionDraft = {
  learnerLevel: '',
  curriculum: 'banglaMedium',
  subjects: [],
  tutoringMode: 'home',
  tutorGender: 'any',
  area: '',
  daysPerWeek: '5',
  preferredTime: 'afternoon',
  sessionLength: '90',
  monthlyBudget: '',
  guardianName: '',
  phone: '',
  notes: '',
};

const draftStorageKey = 'teacher-khuji-guardian-tuition-draft-v1';

function toAsciiDigits(value: string) {
  return value.replace(/[০-৯]/g, (digit) => String('০১২৩৪৫৬৭৮৯'.indexOf(digit)));
}

export function TuitionRequestWizard() {
  const t = useTranslations('tuitionForm');
  const search = useTranslations('search');
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<TuitionDraft>(initialDraft);
  const [errors, setErrors] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(draftStorageKey);
      if (saved) setDraft({ ...initialDraft, ...JSON.parse(saved) as Partial<TuitionDraft> });
    } catch {
      // Storage may be unavailable in private or restricted browsing modes.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      try {
        window.sessionStorage.setItem(draftStorageKey, JSON.stringify(draft));
      } catch {
        // Continue with in-memory form state when browser storage is unavailable.
      }
    }
  }, [draft, hydrated]);

  const update = <K extends keyof TuitionDraft>(key: K, value: TuitionDraft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setErrors([]);
  };

  const toggleSubject = (subject: string) => {
    setDraft((current) => ({
      ...current,
      subjects: current.subjects.includes(subject)
        ? current.subjects.filter((item) => item !== subject)
        : [...current.subjects, subject],
    }));
    setErrors([]);
  };

  const validateStep = () => {
    const nextErrors: string[] = [];
    if (step === 0) {
      if (!draft.learnerLevel) nextErrors.push(t('errors.level'));
      if (draft.subjects.length === 0) nextErrors.push(t('errors.subject'));
    }
    if (step === 1) {
      if (!draft.area) nextErrors.push(t('errors.area'));
      if (!draft.daysPerWeek) nextErrors.push(t('errors.days'));
    }
    if (step === 2) {
      if (!draft.monthlyBudget || Number(toAsciiDigits(draft.monthlyBudget)) <= 0) nextErrors.push(t('errors.budget'));
      if (!draft.guardianName.trim()) nextErrors.push(t('errors.name'));
      const normalizedPhone = toAsciiDigits(draft.phone).replace(/[\s-]/g, '');
      if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(normalizedPhone)) nextErrors.push(t('errors.phone'));
    }
    setErrors(nextErrors);
    return nextErrors.length === 0;
  };

  const goNext = () => {
    if (validateStep()) setStep((current) => Math.min(current + 1, 2));
  };

  const finishPreview = () => {
    if (validateStep()) setCompleted(true);
  };

  const resetDraft = () => {
    setDraft(initialDraft);
    setStep(0);
    setErrors([]);
    setCompleted(false);
    try {
      window.sessionStorage.removeItem(draftStorageKey);
    } catch {
      // Reset still works in memory when browser storage is unavailable.
    }
  };

  const steps = [t('steps.requirements'), t('steps.schedule'), t('steps.budgetContact')];
  const selectClass = 'form-control';
  const labelClass = 'form-label';

  if (completed) {
    return (
      <section className="mx-auto max-w-3xl rounded-3xl border border-brand-100 bg-white p-6 text-center shadow-card sm:p-10">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-700"><CheckCircle2 size={34} /></span>
        <h2 className="mt-5 text-2xl font-extrabold leading-[1.45] text-brand-950">{t('previewCompleteTitle')}</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">{t('previewCompleteDescription')}</p>
        <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-bold text-slate-500">{t('learnerLevel')}</p>
            <p className="mt-1 text-sm font-extrabold text-brand-950">{draft.learnerLevel ? search(`classes.${draft.learnerLevel}`) : '—'}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-bold text-slate-500">{t('area')}</p>
            <p className="mt-1 text-sm font-extrabold text-brand-950">{draft.area ? search(`areas.${draft.area}`) : '—'}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 sm:col-span-2">
            <p className="text-xs font-bold text-slate-500">{t('subjects')}</p>
            <p className="mt-1 text-sm font-extrabold text-brand-950">{draft.subjects.map((subject) => search(`subjects.${subject}`)).join(locale === 'bn' ? '、' : ', ')}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-bold text-slate-500">{t('monthlyBudget')}</p>
            <p className="mt-1 text-sm font-extrabold text-brand-950">৳{new Intl.NumberFormat(locale).format(Number(toAsciiDigits(draft.monthlyBudget)) || 0)}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-bold text-slate-500">{t('phone')}</p>
            <p className="mt-1 text-sm font-extrabold text-brand-950">{draft.phone}</p>
          </div>
        </div>
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-left">
          <p className="text-sm font-extrabold text-amber-900">{t('previewOnlyTitle')}</p>
          <p className="mt-1 text-sm leading-7 text-amber-800">{t('previewOnlyDescription')}</p>
        </div>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={resetDraft} className="button-secondary min-h-12 px-5">{t('editAnother')}</button>
          <Link href="/guardian" className="button-primary min-h-12 px-5">{t('backToDashboard')} <ArrowRight size={17} /></Link>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-5 rounded-2xl border border-brand-100 bg-brand-50/80 p-4">
        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-brand-700"><ShieldCheck size={19} /></span>
          <div>
            <p className="text-sm font-extrabold text-brand-950">{t('privacyTitle')}</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">{t('privacyDescription')}</p>
          </div>
        </div>
      </div>

      <div className="mb-5 rounded-3xl border border-slate-200 bg-white p-4 shadow-card sm:p-6">
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {steps.map((label, index) => (
            <div key={label} className="min-w-0">
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-extrabold ${index <= step ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {index < step ? <Check size={17} /> : new Intl.NumberFormat(locale).format(index + 1)}
              </div>
              <p className={`mt-2 text-xs font-bold leading-5 sm:text-sm ${index === step ? 'text-brand-900' : 'text-slate-500'}`}>{label}</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full transition-all ${index <= step ? 'w-full bg-brand-600' : 'w-0'}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (step < 2) goNext();
          else finishPreview();
        }}
        className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-7 lg:p-8"
      >
        {step === 0 && (
          <section aria-labelledby="requirements-title">
            <div className="mb-6 flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><BookOpen size={21} /></span>
              <div>
                <h2 id="requirements-title" className="text-xl font-extrabold text-brand-950 sm:text-2xl">{t('requirementsTitle')}</h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">{t('requirementsDescription')}</p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>{t('learnerLevel')} <span className="text-red-600">*</span></span>
                <select className={selectClass} value={draft.learnerLevel} onChange={(event) => update('learnerLevel', event.target.value)}>
                  <option value="">{t('chooseLevel')}</option>
                  {classKeys.map((key) => <option key={key} value={key}>{search(`classes.${key}`)}</option>)}
                </select>
              </label>
              <label className="block">
                <span className={labelClass}>{t('curriculum')}</span>
                <select className={selectClass} value={draft.curriculum} onChange={(event) => update('curriculum', event.target.value)}>
                  <option value="banglaMedium">{t('curriculums.banglaMedium')}</option>
                  <option value="englishVersion">{t('curriculums.englishVersion')}</option>
                  <option value="englishMedium">{t('curriculums.englishMedium')}</option>
                  <option value="other">{t('curriculums.other')}</option>
                </select>
              </label>
            </div>

            <fieldset className="mt-6">
              <legend className={labelClass}>{t('subjects')} <span className="text-red-600">*</span></legend>
              <p className="mb-3 text-sm leading-6 text-slate-500">{t('subjectsHint')}</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {subjectKeys.map((key) => {
                  const selected = draft.subjects.includes(key);
                  return (
                    <label key={key} className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${selected ? 'border-brand-400 bg-brand-50 text-brand-900' : 'border-slate-200 bg-white text-slate-700 hover:border-brand-200'}`}>
                      <input className="h-4 w-4 accent-[#106451]" type="checkbox" checked={selected} onChange={() => toggleSubject(key)} />
                      <span>{search(`subjects.${key}`)}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>{t('tutoringMode')}</span>
                <select className={selectClass} value={draft.tutoringMode} onChange={(event) => update('tutoringMode', event.target.value)}>
                  <option value="home">{t('modes.home')}</option>
                  <option value="online">{t('modes.online')}</option>
                  <option value="either">{t('modes.either')}</option>
                </select>
              </label>
              <label className="block">
                <span className={labelClass}>{t('tutorGender')}</span>
                <select className={selectClass} value={draft.tutorGender} onChange={(event) => update('tutorGender', event.target.value)}>
                  <option value="any">{t('genders.any')}</option>
                  <option value="male">{t('genders.male')}</option>
                  <option value="female">{t('genders.female')}</option>
                </select>
              </label>
            </div>
          </section>
        )}

        {step === 1 && (
          <section aria-labelledby="schedule-title">
            <div className="mb-6 flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eef3fb] text-[#456d9a]"><CalendarDays size={21} /></span>
              <div>
                <h2 id="schedule-title" className="text-xl font-extrabold text-brand-950 sm:text-2xl">{t('scheduleTitle')}</h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">{t('scheduleDescription')}</p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>{t('area')} <span className="text-red-600">*</span></span>
                <select className={selectClass} value={draft.area} onChange={(event) => update('area', event.target.value)}>
                  <option value="">{t('chooseArea')}</option>
                  {areaKeys.map((key) => <option key={key} value={key}>{search(`areas.${key}`)}</option>)}
                </select>
              </label>
              <label className="block">
                <span className={labelClass}>{t('daysPerWeek')} <span className="text-red-600">*</span></span>
                <select className={selectClass} value={draft.daysPerWeek} onChange={(event) => update('daysPerWeek', event.target.value)}>
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => <option key={day} value={String(day)}>{t('daysValue', { count: day })}</option>)}
                </select>
              </label>
              <label className="block">
                <span className={labelClass}>{t('preferredTime')}</span>
                <select className={selectClass} value={draft.preferredTime} onChange={(event) => update('preferredTime', event.target.value)}>
                  <option value="morning">{t('times.morning')}</option>
                  <option value="afternoon">{t('times.afternoon')}</option>
                  <option value="evening">{t('times.evening')}</option>
                  <option value="flexible">{t('times.flexible')}</option>
                </select>
              </label>
              <label className="block">
                <span className={labelClass}>{t('sessionLength')}</span>
                <select className={selectClass} value={draft.sessionLength} onChange={(event) => update('sessionLength', event.target.value)}>
                  <option value="60">{t('minutesValue', { count: 60 })}</option>
                  <option value="90">{t('minutesValue', { count: 90 })}</option>
                  <option value="120">{t('minutesValue', { count: 120 })}</option>
                </select>
              </label>
            </div>
            <div className="mt-6 rounded-2xl bg-[#f7faf8] p-4">
              <div className="flex items-center gap-2 text-brand-800"><MapPin size={18} /><p className="text-sm font-extrabold">{t('locationPrivacyTitle')}</p></div>
              <p className="mt-1 text-sm leading-6 text-slate-600">{t('locationPrivacyDescription')}</p>
            </div>
          </section>
        )}

        {step === 2 && (
          <section aria-labelledby="budget-title">
            <div className="mb-6 flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fff6df] text-[#9a7418]"><Wallet size={21} /></span>
              <div>
                <h2 id="budget-title" className="text-xl font-extrabold text-brand-950 sm:text-2xl">{t('budgetTitle')}</h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">{t('budgetDescription')}</p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>{t('monthlyBudget')} <span className="text-red-600">*</span></span>
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500">৳</span>
                  <input className={`${selectClass} pl-9`} type="text" inputMode="numeric" maxLength={7} placeholder={t('budgetPlaceholder')} value={draft.monthlyBudget} onChange={(event) => update('monthlyBudget', event.target.value.replace(/[^0-9০-৯]/g, ''))} />
                </div>
                <span className="mt-1 block text-xs leading-5 text-slate-500">{t('budgetHint')}</span>
              </label>
              <label className="block">
                <span className={labelClass}>{t('guardianName')} <span className="text-red-600">*</span></span>
                <input className={selectClass} autoComplete="name" placeholder={t('namePlaceholder')} value={draft.guardianName} onChange={(event) => update('guardianName', event.target.value)} />
              </label>
              <label className="block sm:col-span-2">
                <span className={labelClass}>{t('phone')} <span className="text-red-600">*</span></span>
                <input className={selectClass} type="tel" inputMode="tel" autoComplete="tel" placeholder={t('phonePlaceholder')} value={draft.phone} onChange={(event) => update('phone', event.target.value)} />
                <span className="mt-1 block text-xs leading-5 text-slate-500">{t('phoneHint')}</span>
              </label>
              <label className="block sm:col-span-2">
                <span className={labelClass}>{t('additionalNotes')}</span>
                <textarea className={`${selectClass} min-h-28 resize-y`} rows={4} maxLength={600} placeholder={t('notesPlaceholder')} value={draft.notes} onChange={(event) => update('notes', event.target.value)} />
                <span className="mt-1 block text-right text-xs text-slate-500">{draft.notes.length}/600</span>
              </label>
            </div>
          </section>
        )}

        {errors.length > 0 && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4" role="alert" aria-live="polite">
            <p className="text-sm font-bold text-red-800">{t('fixErrors')}</p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6 text-red-700">
              {errors.map((error) => <li key={error}>{error}</li>)}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          {step > 0 ? (
            <button type="button" onClick={() => { setStep((current) => current - 1); setErrors([]); }} className="button-secondary min-h-12 px-5">
              <ArrowLeft size={17} /> {t('previous')}
            </button>
          ) : (
            <Link href="/guardian" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold text-slate-600 hover:bg-slate-50"><ArrowLeft size={17} /> {t('cancel')}</Link>
          )}
          <button type="submit" className="button-primary min-h-12 px-6">
            {step === 2 ? t('reviewAndFinish') : t('continue')} <ArrowRight size={17} />
          </button>
        </div>
      </form>

      <div className="mt-4 flex items-start gap-2 px-1 text-xs leading-6 text-slate-500">
        <Clock3 size={15} className="mt-0.5 shrink-0" />
        <p>{t('timeHint')}</p>
      </div>
    </div>
  );
}

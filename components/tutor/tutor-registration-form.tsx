'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Camera,
  Check,
  GraduationCap,
  ImagePlus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  UserRound,
  Video,
  Wallet,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';

type TutorDraft = {
  fullName: string;
  phone: string;
  email: string;
  profilePhoto: string;
  institution: string;
  department: string;
  degree: string;
  academicYear: string;
  cgpa: string;
  subjects: string[];
  classLevels: string[];
  areas: string[];
  availableDays: string[];
  preferredTime: string;
  teachingMode: string;
  expectedSalary: string;
  demoVideoUrl: string;
  bio: string;
  confirmedAdult: boolean;
};

type StoredTutorDraft = {
  draft: TutorDraft;
  step: number;
  completed: boolean;
};

const storageKey = 'teacher-khuji-tutor-registration-v1';
const maxPhotoBytes = 5 * 1024 * 1024;
const subjectKeys = ['math', 'physics', 'chemistry', 'biology', 'english', 'bangla', 'ict', 'accounting'] as const;
const classKeys = ['primary', 'junior', 'secondary', 'higherSecondary', 'admission'] as const;
const areaKeys = ['santosh', 'kagmari', 'sabalia', 'biswasBetka', 'akurTakur', 'victoriaRoad'] as const;
const dayKeys = ['saturday', 'sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday'] as const;

const initialDraft: TutorDraft = {
  fullName: '',
  phone: '',
  email: '',
  profilePhoto: '',
  institution: '',
  department: '',
  degree: 'undergraduate',
  academicYear: '',
  cgpa: '',
  subjects: [],
  classLevels: [],
  areas: [],
  availableDays: [],
  preferredTime: 'flexible',
  teachingMode: 'home',
  expectedSalary: '',
  demoVideoUrl: '',
  bio: '',
  confirmedAdult: false,
};

function toAsciiDigits(value: string) {
  return value.replace(/[০-৯]/g, (digit) => String('০১২৩৪৫৬৭৮৯'.indexOf(digit)));
}

export function TutorRegistrationForm() {
  const t = useTranslations('tutorRegistration');
  const search = useTranslations('search');
  const locale = useLocale();
  const [draft, setDraft] = useState<TutorDraft>(initialDraft);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [cropSource, setCropSource] = useState<HTMLImageElement | null>(null);
  const [cropZoom, setCropZoom] = useState(1);
  const [cropX, setCropX] = useState(50);
  const [cropY, setCropY] = useState(50);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as StoredTutorDraft;
        if (parsed && parsed.draft && typeof parsed.draft === 'object') {
          setDraft({ ...initialDraft, ...parsed.draft });
          setStep(Math.min(Math.max(parsed.step ?? 0, 0), 2));
          setCompleted(Boolean(parsed.completed));
        }
      }
    } catch {
      // The form remains usable in memory if session storage is unavailable.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify({ draft, step, completed }));
    } catch {
      // The current form remains usable if browser storage is unavailable.
    }
  }, [draft, step, completed, loaded]);

  useEffect(() => {
    if (!cropSource) return;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const context = canvas.getContext('2d');
    if (!context) {
      setPhotoError(t('errors.photoRead'));
      return;
    }

    const sourceWidth = cropSource.naturalWidth || cropSource.width;
    const sourceHeight = cropSource.naturalHeight || cropSource.height;
    const coverScale = Math.max(canvas.width / sourceWidth, canvas.height / sourceHeight);
    const scale = coverScale * cropZoom;
    const drawWidth = sourceWidth * scale;
    const drawHeight = sourceHeight * scale;
    const drawX = (canvas.width - drawWidth) * (cropX / 100);
    const drawY = (canvas.height - drawHeight) * (cropY / 100);

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(cropSource, drawX, drawY, drawWidth, drawHeight);

    try {
      const compressedPhoto = canvas.toDataURL('image/webp', 0.82);
      setDraft((current) => current.profilePhoto === compressedPhoto
        ? current
        : { ...current, profilePhoto: compressedPhoto });
    } catch {
      setPhotoError(t('errors.photoRead'));
    }
  }, [cropSource, cropZoom, cropX, cropY, t]);

  const update = <K extends keyof TutorDraft>(key: K, value: TutorDraft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setErrors([]);
  };

  const toggleList = (key: 'subjects' | 'classLevels' | 'areas' | 'availableDays', value: string) => {
    setDraft((current) => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter((item) => item !== value)
        : [...current[key], value],
    }));
    setErrors([]);
  };

  const handlePhotoFile = (file?: File) => {
    if (!file) return;
    const supportedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!supportedTypes.includes(file.type)) {
      setPhotoError(t('errors.photoInvalid'));
      return;
    }
    if (file.size > maxPhotoBytes) {
      setPhotoError(t('errors.photoTooLarge'));
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const image = new window.Image();
    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      setCropSource(image);
      setCropZoom(1);
      setCropX(50);
      setCropY(50);
      setPhotoError('');
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      setPhotoError(t('errors.photoRead'));
    };
    image.src = objectUrl;
  };

  const removePhoto = () => {
    setCropSource(null);
    setDraft((current) => ({ ...current, profilePhoto: '' }));
    setCropZoom(1);
    setCropX(50);
    setCropY(50);
    setPhotoError('');
    if (galleryInputRef.current) galleryInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const validateStep = () => {
    const nextErrors: string[] = [];

    if (step === 0) {
      if (draft.fullName.trim().length < 2) nextErrors.push(t('errors.name'));
      const phone = toAsciiDigits(draft.phone).replace(/[\s-]/g, '');
      if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(phone)) nextErrors.push(t('errors.phone'));
      if (draft.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) nextErrors.push(t('errors.email'));
    }

    if (step === 1) {
      if (draft.institution.trim().length < 2) nextErrors.push(t('errors.institution'));
      if (draft.department.trim().length < 2) nextErrors.push(t('errors.department'));
      if (!draft.degree) nextErrors.push(t('errors.degree'));
    }

    if (step === 2) {
      if (draft.subjects.length === 0) nextErrors.push(t('errors.subjects'));
      if (draft.classLevels.length === 0) nextErrors.push(t('errors.levels'));
      if (draft.areas.length === 0) nextErrors.push(t('errors.areas'));
      if (draft.availableDays.length === 0) nextErrors.push(t('errors.days'));
      if (!draft.expectedSalary || Number(toAsciiDigits(draft.expectedSalary)) <= 0) {
        nextErrors.push(t('errors.salary'));
      }
      if (draft.demoVideoUrl && !/^https?:\/\/(www\.)?(youtube\.com|youtu\.be)\//i.test(draft.demoVideoUrl.trim())) {
        nextErrors.push(t('errors.video'));
      }
      if (!draft.profilePhoto) nextErrors.push(t('errors.photo'));
      if (!draft.confirmedAdult) nextErrors.push(t('errors.age'));
    }

    setErrors(nextErrors);
    return nextErrors.length === 0;
  };

  const nextStep = () => {
    if (validateStep()) setStep((current) => Math.min(current + 1, 2));
  };

  const finishPreview = () => {
    if (validateStep()) setCompleted(true);
  };

  const resetForm = () => {
    setDraft(initialDraft);
    setStep(0);
    setErrors([]);
    setPhotoError('');
    setCropSource(null);
    setCropZoom(1);
    setCropX(50);
    setCropY(50);
    setCompleted(false);
    try {
      window.sessionStorage.removeItem(storageKey);
    } catch {
      // Reset still works in memory.
    }
  };

  const stepLabels = [t('steps.personal'), t('steps.academic'), t('steps.teaching'), t('steps.review')];

  if (completed) {
    return (
      <div className="mx-auto max-w-5xl">
        <ProgressSteps labels={stepLabels} activeStep={3} locale={locale} />
        <section className="mt-5 overflow-hidden rounded-[30px] border border-brand-100 bg-white shadow-[0_14px_42px_rgba(7,63,54,0.07)]">
          <div className="bg-[#0b453b] px-5 py-7 text-white sm:px-8 sm:py-9">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#c5e7d4]">{t('previewProfile')}</p>
            <div className="mt-5 flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-white/20 bg-white/10 shadow-lg">
                <Image src={draft.profilePhoto} alt={t('profilePhoto.photoAlt')} fill sizes="112px" unoptimized className="object-cover" />
              </div>
              <div className="min-w-0">
                <h2 className="text-2xl font-extrabold leading-[1.4] sm:text-3xl">{t('previewTitle')}</h2>
                <p className="mt-2 text-lg font-bold text-white">{draft.fullName}</p>
                <p className="mt-1 text-sm leading-7 text-white/75">{draft.department} · {draft.institution}</p>
              </div>
            </div>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-white/75">{t('previewDescription')}</p>
          </div>

          <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-2">
            <section className="min-w-0">
              <h3 className="mb-3 text-base font-extrabold text-brand-950">{t('previewProfile')}</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <SummaryItem label={t('fields.fullName')} value={draft.fullName} />
                <SummaryItem label={t('fields.phone')} value={draft.phone} />
                <SummaryItem label={t('fields.email')} value={draft.email || '—'} full />
              </div>
            </section>

            <section className="min-w-0">
              <h3 className="mb-3 text-base font-extrabold text-brand-950">{t('previewAcademic')}</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <SummaryItem label={t('fields.institution')} value={draft.institution} full />
                <SummaryItem label={t('fields.department')} value={draft.department} />
                <SummaryItem label={t('fields.degree')} value={t(`degrees.${draft.degree}`)} />
                <SummaryItem label={t('fields.academicYear')} value={draft.academicYear || '—'} />
                <SummaryItem label={t('fields.cgpa')} value={draft.cgpa || '—'} />
              </div>
            </section>

            <section className="min-w-0 lg:col-span-2">
              <h3 className="mb-3 text-base font-extrabold text-brand-950">{t('previewTeaching')}</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <SummaryItem label={t('fields.subjects')} value={draft.subjects.map((key) => search(`subjects.${key}`)).join(locale === 'bn' ? '、' : ', ')} full />
                <SummaryItem label={t('fields.classLevels')} value={draft.classLevels.map((key) => search(`classes.${key}`)).join(locale === 'bn' ? '、' : ', ')} full />
                <SummaryItem label={t('fields.areas')} value={draft.areas.map((key) => search(`areas.${key}`)).join(locale === 'bn' ? '、' : ', ')} full />
                <SummaryItem label={t('fields.availableDays')} value={draft.availableDays.map((key) => t(`days.${key}`)).join(locale === 'bn' ? '、' : ', ')} full />
                <SummaryItem label={t('fields.preferredTime')} value={t(`times.${draft.preferredTime}`)} />
                <SummaryItem label={t('fields.teachingMode')} value={t(`modes.${draft.teachingMode}`)} />
                <SummaryItem label={t('fields.expectedSalary')} value={`৳${new Intl.NumberFormat(locale).format(Number(toAsciiDigits(draft.expectedSalary)) || 0)}`} />
                <SummaryItem label={t('fields.demoVideo')} value={draft.demoVideoUrl || '—'} />
                {draft.bio && <SummaryItem label={t('fields.bio')} value={draft.bio} full />}
              </div>
            </section>
          </div>

          <div className="mx-5 mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:mx-8 sm:mb-8">
            <div className="flex items-start gap-3">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-amber-800" />
              <div>
                <p className="text-sm font-extrabold text-amber-950">{t('previewNoticeTitle')}</p>
                <p className="mt-1 text-sm leading-7 text-amber-900/80">{t('previewNoticeDescription')}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <button type="button" onClick={resetForm} className="button-secondary min-h-12 px-5">
              {t('startAgain')}
            </button>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => { setCompleted(false); setStep(0); setErrors([]); }} className="button-secondary min-h-12 px-5">
                <ArrowLeft size={17} /> {t('previewEdit')}
              </button>
              <Link href="/tutor" className="button-primary min-h-12 px-5">
                {t('viewDashboard')} <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-5 flex items-start gap-3 rounded-2xl border border-brand-100 bg-white p-4 shadow-[0_8px_24px_rgba(7,63,54,0.035)] sm:p-5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
          <ShieldCheck size={20} />
        </span>
        <div>
          <p className="text-sm font-extrabold text-brand-950">{t('privacyTitle')}</p>
          <p className="mt-1 text-sm leading-7 text-slate-600">{t('privacyDescription')}</p>
        </div>
      </div>

      <ProgressSteps labels={stepLabels} activeStep={step} locale={locale} />

      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (step < 2) nextStep();
          else finishPreview();
        }}
        className="mt-5 rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_14px_42px_rgba(7,63,54,0.055)] sm:p-7 lg:p-9"
      >
        {step === 0 && (
          <section aria-labelledby="tutor-personal-title">
            <FormSectionHeading id="tutor-personal-title" icon={<UserRound size={21} />} title={t('sections.personalTitle')} description={t('sections.personalDescription')} />

            <div className="mb-7 rounded-[24px] border border-brand-100 bg-[#f8fbf8] p-4 sm:p-5">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="relative mx-auto h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-white bg-[#e7f2eb] shadow-[0_4px_18px_rgba(7,63,54,0.12)] sm:mx-0">
                  {draft.profilePhoto ? (
                    <Image src={draft.profilePhoto} alt={t('profilePhoto.photoAlt')} fill sizes="112px" unoptimized className="object-cover" />
                  ) : (
                    <span className="grid h-full w-full place-items-center text-brand-700"><UserRound size={42} strokeWidth={1.5} /></span>
                  )}
                </div>

                <div className="min-w-0 flex-1 text-center sm:text-left">
                  <h3 className="text-base font-extrabold text-brand-950">{t('profilePhoto.title')}</h3>
                  <p className="mt-1 text-sm leading-7 text-slate-600">{t('profilePhoto.description')}</p>
                  <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row sm:flex-wrap sm:justify-start">
                    <button type="button" onClick={() => galleryInputRef.current?.click()} className="button-primary min-h-11 px-4 text-sm">
                      <ImagePlus size={17} /> {draft.profilePhoto ? t('profilePhoto.changePhoto') : t('profilePhoto.choosePhoto')}
                    </button>
                    <button type="button" onClick={() => cameraInputRef.current?.click()} className="button-secondary min-h-11 px-4 text-sm">
                      <Camera size={17} /> {t('profilePhoto.takePhoto')}
                    </button>
                    {draft.profilePhoto && (
                      <button type="button" onClick={removePhoto} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold text-rose-700 transition hover:bg-rose-50">
                        <Trash2 size={16} /> {t('profilePhoto.removePhoto')}
                      </button>
                    )}
                  </div>
                  <p className="mt-3 text-xs leading-6 text-slate-500">{t('profilePhoto.photoHint')}</p>
                </div>
              </div>

              <input
                ref={galleryInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(event) => { handlePhotoFile(event.target.files?.[0]); event.currentTarget.value = ''; }}
                aria-label={t('profilePhoto.choosePhoto')}
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                capture="user"
                className="sr-only"
                onChange={(event) => { handlePhotoFile(event.target.files?.[0]); event.currentTarget.value = ''; }}
                aria-label={t('profilePhoto.takePhoto')}
              />

              {photoError && <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold leading-6 text-red-700" role="alert">{photoError}</p>}

              {cropSource && (
                <div className="mt-5 border-t border-brand-100 pt-5">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-extrabold text-brand-950">{t('profilePhoto.cropTitle')}</h4>
                    <button type="button" onClick={() => { setCropZoom(1); setCropX(50); setCropY(50); }} className="inline-flex min-h-9 items-center gap-2 rounded-lg px-3 text-xs font-bold text-brand-700 transition hover:bg-white">
                      <RotateCcw size={14} /> {t('profilePhoto.resetCrop')}
                    </button>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <RangeControl label={t('profilePhoto.zoom')} value={cropZoom} min={1} max={2.5} step={0.05} display={`${cropZoom.toFixed(1)}×`} onChange={setCropZoom} />
                    <RangeControl label={t('profilePhoto.horizontal')} value={cropX} min={0} max={100} step={1} display={`${Math.round(cropX)}%`} onChange={setCropX} />
                    <RangeControl label={t('profilePhoto.vertical')} value={cropY} min={0} max={100} step={1} display={`${Math.round(cropY)}%`} onChange={setCropY} />
                  </div>
                </div>
              )}
              <p className="mt-4 text-xs leading-6 text-slate-500">{t('profilePhoto.photoPrivacy')}</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={t('fields.fullName')} required>
                <input className="form-control" autoComplete="name" value={draft.fullName} onChange={(event) => update('fullName', event.target.value)} placeholder={t('placeholders.fullName')} />
              </Field>
              <Field label={t('fields.phone')} required>
                <input className="form-control" type="tel" inputMode="tel" autoComplete="tel" value={draft.phone} onChange={(event) => update('phone', event.target.value)} placeholder={t('placeholders.phone')} />
              </Field>
              <Field label={t('fields.email')} hint={t('optional')}>
                <input className="form-control" type="email" autoComplete="email" value={draft.email} onChange={(event) => update('email', event.target.value)} placeholder={t('placeholders.email')} />
              </Field>
            </div>
          </section>
        )}

        {step === 1 && (
          <section aria-labelledby="tutor-academic-title">
            <FormSectionHeading id="tutor-academic-title" icon={<GraduationCap size={21} />} title={t('sections.academicTitle')} description={t('sections.academicDescription')} />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={t('fields.institution')} required>
                <input className="form-control" value={draft.institution} onChange={(event) => update('institution', event.target.value)} placeholder={t('placeholders.institution')} />
              </Field>
              <Field label={t('fields.department')} required>
                <input className="form-control" value={draft.department} onChange={(event) => update('department', event.target.value)} placeholder={t('placeholders.department')} />
              </Field>
              <Field label={t('fields.degree')} required>
                <select className="form-control" value={draft.degree} onChange={(event) => update('degree', event.target.value)}>
                  <option value="undergraduate">{t('degrees.undergraduate')}</option>
                  <option value="graduate">{t('degrees.graduate')}</option>
                  <option value="college">{t('degrees.college')}</option>
                  <option value="other">{t('degrees.other')}</option>
                </select>
              </Field>
              <Field label={t('fields.academicYear')} hint={t('optional')}>
                <input className="form-control" value={draft.academicYear} onChange={(event) => update('academicYear', event.target.value)} placeholder={t('placeholders.academicYear')} />
              </Field>
              <Field label={t('fields.cgpa')} hint={t('optional')}>
                <input className="form-control" inputMode="decimal" value={draft.cgpa} onChange={(event) => update('cgpa', event.target.value)} placeholder={t('placeholders.cgpa')} />
              </Field>
            </div>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <GraduationCap size={19} className="mt-0.5 shrink-0 text-brand-700" />
              <p className="text-sm leading-7 text-slate-600">{t('academicHint')}</p>
            </div>
          </section>
        )}

        {step === 2 && (
          <section aria-labelledby="tutor-teaching-title">
            <FormSectionHeading id="tutor-teaching-title" icon={<BookOpen size={21} />} title={t('sections.teachingTitle')} description={t('sections.teachingDescription')} />

            <fieldset>
              <legend className="form-label">{t('fields.subjects')} <span className="text-red-600">*</span></legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {subjectKeys.map((key) => (
                  <ChoiceCheckbox key={key} label={search(`subjects.${key}`)} checked={draft.subjects.includes(key)} onChange={() => toggleList('subjects', key)} />
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="form-label">{t('fields.classLevels')} <span className="text-red-600">*</span></legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {classKeys.map((key) => (
                  <ChoiceCheckbox key={key} label={search(`classes.${key}`)} checked={draft.classLevels.includes(key)} onChange={() => toggleList('classLevels', key)} />
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="form-label">{t('fields.areas')} <span className="text-red-600">*</span></legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {areaKeys.map((key) => (
                  <ChoiceCheckbox key={key} label={search(`areas.${key}`)} checked={draft.areas.includes(key)} onChange={() => toggleList('areas', key)} />
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="form-label">{t('fields.availableDays')} <span className="text-red-600">*</span></legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {dayKeys.map((key) => (
                  <ChoiceCheckbox key={key} label={t(`days.${key}`)} checked={draft.availableDays.includes(key)} onChange={() => toggleList('availableDays', key)} />
                ))}
              </div>
            </fieldset>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label={t('fields.preferredTime')}>
                <select className="form-control" value={draft.preferredTime} onChange={(event) => update('preferredTime', event.target.value)}>
                  <option value="morning">{t('times.morning')}</option>
                  <option value="afternoon">{t('times.afternoon')}</option>
                  <option value="evening">{t('times.evening')}</option>
                  <option value="flexible">{t('times.flexible')}</option>
                </select>
              </Field>
              <Field label={t('fields.teachingMode')}>
                <select className="form-control" value={draft.teachingMode} onChange={(event) => update('teachingMode', event.target.value)}>
                  <option value="home">{t('modes.home')}</option>
                  <option value="online">{t('modes.online')}</option>
                  <option value="both">{t('modes.both')}</option>
                </select>
              </Field>
              <Field label={t('fields.expectedSalary')} required hint={t('salaryHint')}>
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-500">৳</span>
                  <input className="form-control pl-9" inputMode="numeric" value={draft.expectedSalary} onChange={(event) => update('expectedSalary', event.target.value.replace(/[^0-9০-৯]/g, ''))} placeholder={t('placeholders.expectedSalary')} />
                </div>
              </Field>
              <Field label={t('fields.demoVideo')} hint={t('optional')}>
                <div className="relative">
                  <Video size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input className="form-control pl-10" type="url" value={draft.demoVideoUrl} onChange={(event) => update('demoVideoUrl', event.target.value)} placeholder={t('placeholders.demoVideo')} />
                </div>
              </Field>
              <Field label={t('fields.bio')} hint={t('optional')}>
                <textarea className="form-control min-h-28 resize-y" rows={3} maxLength={500} value={draft.bio} onChange={(event) => update('bio', event.target.value)} placeholder={t('placeholders.bio')} />
                <span className="mt-1 block text-right text-xs text-slate-400">{draft.bio.length}/500</span>
              </Field>
            </div>

            <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border border-brand-100 bg-brand-50/70 p-4">
              <input type="checkbox" checked={draft.confirmedAdult} onChange={(event) => update('confirmedAdult', event.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#106451]" />
              <span className="text-sm font-semibold leading-7 text-brand-950">{t('ageConfirmation')}</span>
            </label>
          </section>
        )}

        {errors.length > 0 && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4" role="alert" aria-live="polite">
            <p className="text-sm font-bold text-red-800">{t('errors.title')}</p>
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
            <Link href="/register" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold text-slate-600 transition hover:bg-slate-50">
              <ArrowLeft size={17} /> {t('cancel')}
            </Link>
          )}
          <button type="submit" className="button-primary min-h-12 px-6">
            {step === 2 ? t('reviewAndFinish') : t('continue')} <ArrowRight size={17} />
          </button>
        </div>
      </form>

      <div className="mt-4 flex items-start gap-2 px-1 text-xs leading-6 text-slate-500">
        <Wallet size={15} className="mt-0.5 shrink-0" />
        <p>{t('timeHint')}</p>
      </div>
    </div>
  );
}

function ProgressSteps({ labels, activeStep, locale }: { labels: string[]; activeStep: number; locale: string }) {
  return (
    <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-[0_8px_24px_rgba(7,63,54,0.035)] sm:p-5">
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {labels.map((label, index) => {
          const isComplete = index < activeStep;
          const isActive = index === activeStep;
          return (
            <div key={label} className="min-w-0">
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-extrabold ${isComplete || isActive ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {isComplete ? <Check size={17} /> : new Intl.NumberFormat(locale).format(index + 1)}
              </div>
              <p className={`mt-2 break-words text-[11px] font-bold leading-5 sm:text-sm ${isActive ? 'text-brand-900' : isComplete ? 'text-brand-700' : 'text-slate-500'}`}>{label}</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full bg-brand-600 transition-all ${isComplete || isActive ? 'w-full' : 'w-0'}`} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RangeControl({ label, value, min, max, step, display, onChange }: { label: string; value: number; min: number; max: number; step: number; display: string; onChange: (value: number) => void }) {
  return (
    <label className="block min-w-0 rounded-xl border border-slate-200 bg-white p-3">
      <span className="flex items-center justify-between gap-2 text-xs font-bold text-slate-700">
        <span>{label}</span>
        <span className="tabular-nums text-brand-700">{display}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} className="mt-3 w-full accent-[#106451]" />
    </label>
  );
}

function FormSectionHeading({ id, icon, title, description }: { id: string; icon: ReactNode; title: string; description: string }) {
  return (
    <div className="mb-6 flex items-start gap-3">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">{icon}</span>
      <div>
        <h2 id={id} className="text-xl font-extrabold leading-[1.45] text-brand-950 sm:text-2xl">{title}</h2>
        <p className="mt-1 text-sm leading-7 text-slate-600">{description}</p>
      </div>
    </div>
  );
}

function Field({ label, required, hint, children }: { label: string; required?: boolean; hint?: string; children: ReactNode }) {
  return (
    <label className="block min-w-0">
      <span className="form-label">{label} {required && <span className="text-red-600">*</span>}</span>
      {children}
      {hint && <span className="mt-1 block text-xs leading-5 text-slate-500">{hint}</span>}
    </label>
  );
}

function ChoiceCheckbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
      checked ? 'border-brand-400 bg-brand-50 text-brand-900' : 'border-slate-200 bg-white text-slate-700 hover:border-brand-200'
    }`}>
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 shrink-0 accent-[#106451]" />
      <span className="leading-6">{label}</span>
    </label>
  );
}

function SummaryItem({ label, value, full = false }: { label: string; value: string; full?: boolean }) {
  return (
    <div className={`min-w-0 rounded-2xl border border-slate-100 bg-[#f8faf8] p-4 ${full ? 'sm:col-span-2' : ''}`}>
      <p className="text-xs font-bold text-slate-500">{label}</p>
      <p className="mt-1 break-words text-sm font-extrabold leading-6 text-brand-950">{value || '—'}</p>
    </div>
  );
}

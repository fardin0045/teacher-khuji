'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck, UserRound } from 'lucide-react';
import { Link } from '@/i18n/navigation';

function toAsciiDigits(value: string) {
  return value.replace(/[০-৯]/g, (digit) => String('০১২৩৪৫৬৭৮৯'.indexOf(digit)));
}

export function GuardianRegistrationForm() {
  const t = useTranslations('guardianRegistration');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [preview, setPreview] = useState(false);

  const submitPreview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError(t('nameError'));
      return;
    }
    if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(toAsciiDigits(phone).replace(/[\s-]/g, ''))) {
      setError(t('phoneError'));
      return;
    }
    setError('');
    setPreview(true);
  };

  if (preview) {
    return (
      <div className="rounded-3xl border border-brand-100 bg-white p-6 text-center shadow-card sm:p-9">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-700"><CheckCircle2 size={34} /></span>
        <h2 className="mt-5 text-2xl font-extrabold text-brand-950">{t('previewTitle')}</h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600">{t('previewDescription')}</p>
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-left">
          <p className="text-sm font-extrabold text-amber-900">{t('previewNoticeTitle')}</p>
          <p className="mt-1 text-sm leading-7 text-amber-800">{t('previewNoticeDescription')}</p>
        </div>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={() => setPreview(false)} className="button-secondary min-h-12 px-5">{t('editDetails')}</button>
          <Link href="/guardian" className="button-primary min-h-12 px-5">{t('goToDashboard')} <ArrowRight size={17} /></Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submitPreview} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-7">
      <div className="mb-6 flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><UserRound size={21} /></span>
        <div>
          <h2 className="text-xl font-extrabold text-brand-950">{t('formTitle')}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">{t('formDescription')}</p>
        </div>
      </div>

      <div className="mb-5 flex items-start gap-3 rounded-2xl bg-brand-50 p-4">
        <ShieldCheck className="mt-0.5 shrink-0 text-brand-700" size={20} />
        <p className="text-sm leading-6 text-brand-900">{t('privacyNote')}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="form-label">{t('fullName')} <span className="text-red-600">*</span></span>
          <input className="form-control" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder={t('namePlaceholder')} />
        </label>
        <label className="block">
          <span className="form-label">{t('phone')} <span className="text-red-600">*</span></span>
          <input className="form-control" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder={t('phonePlaceholder')} />
        </label>
        <label className="block">
          <span className="form-label">{t('email')}</span>
          <input className="form-control" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={t('emailPlaceholder')} />
        </label>
      </div>

      {error && <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold leading-6 text-red-700" role="alert">{error}</p>}

      <button type="submit" className="button-primary mt-7 min-h-12 w-full">{t('continue')} <ArrowRight size={17} /></button>
      <Link href="/register" className="mx-auto mt-4 inline-flex min-h-10 items-center justify-center gap-2 text-sm font-bold text-slate-600 hover:text-brand-800"><ArrowLeft size={16} />{t('changeAccountType')}</Link>
    </form>
  );
}

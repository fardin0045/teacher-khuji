'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, ShieldCheck, UserRound } from 'lucide-react';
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
      <section className="overflow-hidden rounded-[28px] border border-brand-100 bg-white shadow-[0_12px_34px_rgba(7,63,54,0.055)]">
        <div className="border-b border-slate-100 bg-[#f7faf7] px-5 py-6 sm:px-7">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700">
            <UserRound size={24} />
          </span>
          <h2 className="mt-4 text-xl font-extrabold text-brand-950 sm:text-2xl">{t('previewTitle')}</h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">{t('previewDescription')}</p>
        </div>

        <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-7">
          <SummaryItem label={t('previewName')} value={name} />
          <SummaryItem label={t('previewPhone')} value={phone} />
          <SummaryItem label={t('previewEmail')} value={email || '—'} full />
        </div>

        <div className="mx-5 mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:mx-7 sm:mb-7">
          <p className="text-sm font-extrabold text-amber-950">{t('previewNoticeTitle')}</p>
          <p className="mt-1 text-sm leading-7 text-amber-900/80">{t('previewNoticeDescription')}</p>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 p-5 sm:flex-row sm:justify-between sm:px-7">
          <button type="button" onClick={() => setPreview(false)} className="button-secondary min-h-12 px-5">
            <ArrowLeft size={17} /> {t('editDetails')}
          </button>
          <Link href="/guardian" className="button-primary min-h-12 px-5">
            {t('goToDashboard')} <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <form onSubmit={submitPreview} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_12px_34px_rgba(7,63,54,0.055)] sm:p-7 lg:p-8">
      <div className="mb-6 flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
          <UserRound size={21} />
        </span>
        <div>
          <h2 className="text-xl font-extrabold text-brand-950">{t('formTitle')}</h2>
          <p className="mt-1 text-sm leading-7 text-slate-600">{t('formDescription')}</p>
        </div>
      </div>

      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-brand-100 bg-brand-50/70 p-4">
        <ShieldCheck className="mt-0.5 shrink-0 text-brand-700" size={20} />
        <p className="text-sm leading-7 text-brand-900">{t('privacyNote')}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="form-label">{t('fullName')} <span className="text-red-600">*</span></span>
          <input className="form-control" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder={t('namePlaceholder')} />
        </label>
        <label className="block min-w-0">
          <span className="form-label">{t('phone')} <span className="text-red-600">*</span></span>
          <input className="form-control" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder={t('phonePlaceholder')} />
        </label>
        <label className="block min-w-0">
          <span className="form-label">{t('email')}</span>
          <input className="form-control" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={t('emailPlaceholder')} />
        </label>
      </div>

      {error && <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold leading-6 text-red-700" role="alert">{error}</p>}

      <button type="submit" className="button-primary mt-7 min-h-12 w-full">
        {t('continue')} <ArrowRight size={17} />
      </button>
      <Link href="/register" className="mx-auto mt-4 inline-flex min-h-10 items-center justify-center gap-2 text-sm font-bold text-slate-600 transition hover:text-brand-800">
        <ArrowLeft size={16} /> {t('changeAccountType')}
      </Link>
    </form>
  );
}

function SummaryItem({ label, value, full = false }: { label: string; value: string; full?: boolean }) {
  return (
    <div className={`min-w-0 rounded-2xl border border-slate-100 bg-[#f8faf8] p-4 ${full ? 'sm:col-span-2' : ''}`}>
      <p className="text-xs font-bold text-slate-500">{label}</p>
      <p className="mt-1 break-words text-sm font-extrabold leading-6 text-brand-950">{value}</p>
    </div>
  );
}

'use client';

import { useTransition } from 'react';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { BrandLogo } from '@/components/brand-logo';
import { Link, usePathname, useRouter } from '@/i18n/navigation';

type WorkspaceHeaderProps = {
  badge: string;
};

export function WorkspaceHeader({ badge }: WorkspaceHeaderProps) {
  const locale = useLocale();
  const t = useTranslations('nav');
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const switchLanguage = () => {
    const nextLocale = locale === 'bn' ? 'en' : 'bn';
    startTransition(() => {
      const currentQuery = typeof window === 'undefined' ? '' : window.location.search;
      router.replace(`${pathname}${currentQuery}`, { locale: nextLocale });
    });
  };

  return (
    <header className="sticky top-0 z-50 h-[76px] border-b border-brand-950/[0.07] bg-white/95 backdrop-blur-xl">
      <div className="page-shell flex h-full items-center justify-between gap-3">
        <Link href="/" aria-label={t('homeAria')} className="shrink-0">
          <BrandLogo />
        </Link>

        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="hidden max-w-[220px] truncate rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800 md:inline-flex">
            {badge}
          </span>
          <button
            type="button"
            onClick={switchLanguage}
            disabled={isPending}
            aria-label={t('switchLanguage')}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-brand-900 transition hover:border-brand-300 hover:bg-brand-50 disabled:cursor-wait disabled:opacity-60"
          >
            <Globe2 size={16} />
            <span>{locale === 'bn' ? 'English' : 'বাংলা'}</span>
          </button>
          <Link
            href="/"
            aria-label={t('viewWebsite')}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-brand-700 px-3.5 text-sm font-bold text-white transition hover:bg-brand-800 sm:px-4"
          >
            <span className="hidden sm:inline">{t('viewWebsite')}</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}

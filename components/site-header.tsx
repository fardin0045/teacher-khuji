'use client';

import { useState, useTransition } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, Globe2, Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
import { Link, usePathname, useRouter } from '@/i18n/navigation';

const navigation = [
  { key: 'home', href: '/#home' },
  { key: 'findTutors', href: '/#find-tutors' },
  { key: 'postTuition', href: '/#guardian' },
  { key: 'howItWorks', href: '/#how-it-works' },
  { key: 'about', href: '/#about' },
] as const;

export function SiteHeader() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const switchLanguage = () => {
    setMobileOpen(false);
    const nextLocale = locale === 'bn' ? 'en' : 'bn';
    startTransition(() => {
      const currentQuery =
        typeof window === 'undefined' ? '' : window.location.search;
      router.replace(`${pathname}${currentQuery}`, { locale: nextLocale });
    });
  };

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-950/[0.07] bg-white/95 backdrop-blur-xl">
      <div className="page-shell flex h-[76px] items-center justify-between gap-5">
        <Link
          href="/#home"
          aria-label={t('homeAria')}
          onClick={closeMenu}
          className="shrink-0"
        >
          <BrandLogo />
        </Link>

        <nav
          aria-label={t('mainNavigation')}
          className="hidden items-center gap-7 xl:flex"
        >
          {navigation.map((item) => (
            <Link key={item.key} href={item.href} className="nav-link">
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 md:flex">
          <button
            type="button"
            onClick={switchLanguage}
            disabled={isPending}
            className="language-button"
            aria-label={t('switchLanguage')}
          >
            <Globe2 size={16} strokeWidth={2.1} />
            <span>{locale === 'bn' ? 'English' : 'বাংলা'}</span>
          </button>
          <Link href="/login" className="button-secondary !min-h-11 !px-4">
            {t('login')}
          </Link>
          <Link href="/register" className="button-primary !min-h-11 !px-5">
            {t('register')}
            <ArrowRight size={16} />
          </Link>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-xl border border-brand-100 text-brand-900 transition hover:bg-brand-50 xl:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? t('closeMenu') : t('openMenu')}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-brand-950/10 bg-white px-4 pb-5 pt-3 shadow-soft xl:hidden"
        >
          <nav
            aria-label={t('mobileNavigation')}
            className="mx-auto flex max-w-7xl flex-col"
          >
            {navigation.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={closeMenu}
                className="mobile-nav-link"
              >
                {t(item.key)}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={switchLanguage}
                disabled={isPending}
                className="button-secondary"
              >
                <Globe2 size={17} />
                {locale === 'bn' ? 'English' : 'বাংলা'}
              </button>
              <Link
                href="/login"
                onClick={closeMenu}
                className="button-secondary"
              >
                {t('login')}
              </Link>
              <Link
                href="/register"
                onClick={closeMenu}
                className="button-primary col-span-2"
              >
                {t('register')}
                <ArrowRight size={17} />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

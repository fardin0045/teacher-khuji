'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  Globe2,
  House,
  Info,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
import { Link, usePathname, useRouter } from '@/i18n/navigation';

const navigation = [
  { key: 'home', href: '/', icon: House },
  { key: 'findTutors', href: '/tutors', icon: Search },
  { key: 'postTuition', href: '/guardian/tuition/new', icon: ClipboardList },
  { key: 'howItWorks', href: '/#how-it-works', icon: BookOpen },
  { key: 'about', href: '/#about', icon: Info },
] as const;

export function SiteHeader() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const switchLanguage = () => {
    setMobileOpen(false);
    const nextLocale = locale === 'bn' ? 'en' : 'bn';
    startTransition(() => {
      const currentQuery = typeof window === 'undefined' ? '' : window.location.search;
      router.replace(`${pathname}${currentQuery}`, { locale: nextLocale });
    });
  };

  const closeMenu = () => setMobileOpen(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = 'hidden';

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };

    window.addEventListener('keydown', handleEscape);
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 40);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
      window.clearTimeout(focusTimer);
      menuButton?.focus();
    };
  }, [mobileOpen]);

  const handleDrawerKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab' || !drawerRef.current) return;

    const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-brand-950/[0.07] bg-white/95 backdrop-blur-xl">
      <div className="page-shell flex h-[72px] items-center justify-between gap-4 sm:h-[76px]">
        <Link href="/#home" aria-label={t('homeAria')} onClick={closeMenu} className="shrink-0">
          <BrandLogo />
        </Link>

        <nav aria-label={t('mainNavigation')} className="hidden items-center gap-7 xl:flex">
          {navigation.map((item) => (
            <Link key={item.key} href={item.href} className="nav-link">
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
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
          ref={menuButtonRef}
          type="button"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-brand-100 bg-white text-brand-900 transition hover:bg-brand-50 focus-visible:outline-offset-4 xl:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? t('closeMenu') : t('openMenu')}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>

      <div
        className={`fixed inset-0 z-[80] xl:hidden ${mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label={t('closeMenu')}
          onClick={closeMenu}
          className={`absolute inset-0 h-full w-full bg-slate-950/45 transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <aside
          id="mobile-navigation"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label={t('mobileNavigation')}
          onKeyDown={handleDrawerKeyDown}
          className={`absolute right-0 top-0 flex h-[100dvh] w-[min(70vw,420px)] flex-col border-l border-brand-100 bg-[#fbfcf8] shadow-[-20px_0_60px_rgba(7,63,54,0.18)] transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex min-h-[76px] items-center justify-between gap-3 border-b border-brand-100 bg-white px-4 sm:px-5">
            <Link href="/" onClick={closeMenu} className="min-w-0">
              <BrandLogo />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-900"
              aria-label={t('closeMenu')}
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-5">
            <p className="mb-3 px-1 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-600">
              {t('mobileNavigation')}
            </p>
            <nav className="flex flex-col gap-1.5">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={closeMenu}
                    className="flex min-h-[52px] items-center gap-3 rounded-xl px-3.5 text-[15px] font-bold text-brand-950 transition hover:bg-brand-50 focus-visible:bg-brand-50"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-brand-700 shadow-sm">
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0 flex-1">{t(item.key)}</span>
                    <ArrowRight size={15} className="shrink-0 text-slate-400" />
                  </Link>
                );
              })}
            </nav>

            <div className="my-5 border-t border-brand-100" />

            <div className="grid gap-2">
              <button
                type="button"
                onClick={switchLanguage}
                disabled={isPending}
                className="button-secondary min-h-[50px] w-full justify-center"
              >
                <Globe2 size={17} />
                {locale === 'bn' ? 'English' : 'বাংলা'}
              </button>
              <Link href="/login" onClick={closeMenu} className="button-secondary min-h-[50px] w-full justify-center">
                {t('login')}
              </Link>
              <Link href="/register" onClick={closeMenu} className="button-primary min-h-[50px] w-full justify-center">
                {t('register')}
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="border-t border-brand-100 bg-white px-5 py-4">
            <p className="text-xs leading-6 text-slate-500">{t('drawerFooter')}</p>
          </div>
        </aside>
      </div>
    </>
  );
}

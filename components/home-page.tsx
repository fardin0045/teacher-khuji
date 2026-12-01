import Image from 'next/image';
import {
  ArrowRight,
  Atom,
  BookText,
  CalendarCheck,
  Calculator,
  Code2,
  Dna,
  FlaskConical,
  GraduationCap,
  Handshake,
  Headphones,
  Languages,
  MapPin,
  PlayCircle,
  Search,
  ShieldCheck,
  UserRoundPlus,
  UsersRound,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { TutorSearch } from '@/components/tutor-search';
import { SiteHeader } from '@/components/site-header';
import { BrandLogo } from '@/components/brand-logo';

const subjects = [
  { key: 'math', icon: Calculator, tone: 'mint' },
  { key: 'physics', icon: Atom, tone: 'lavender' },
  { key: 'chemistry', icon: FlaskConical, tone: 'peach' },
  { key: 'biology', icon: Dna, tone: 'sky' },
  { key: 'english', icon: Languages, tone: 'rose' },
  { key: 'bangla', icon: BookText, tone: 'mint' },
  { key: 'ict', icon: Code2, tone: 'lavender' },
  { key: 'admission', icon: GraduationCap, tone: 'gold' },
] as const;

const steps = [
  { key: 'stepOne', icon: CalendarCheck },
  { key: 'stepTwo', icon: Search },
  { key: 'stepThree', icon: Handshake },
] as const;

const benefits = [
  { key: 'verified', icon: ShieldCheck },
  { key: 'video', icon: PlayCircle },
  { key: 'local', icon: MapPin },
  { key: 'support', icon: Headphones },
] as const;

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-9 max-w-2xl text-center">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="section-title mt-3">{title}</h2>
      {description && <p className="section-description mt-3">{description}</p>}
    </div>
  );
}

export function HomePage() {
  const nav = useTranslations('nav');
  const locale = useLocale();
  const hero = useTranslations('hero');
  const subjectsText = useTranslations('subjects');
  const how = useTranslations('how');
  const benefitsText = useTranslations('benefits');
  const cta = useTranslations('cta');
  const footer = useTranslations('footer');

  return (
    <>
      <a href="#home" className="skip-link">
        {nav('skipToContent')}
      </a>
      <SiteHeader />
      <main id="home">
        <section className="hero-section">
          <div className="page-shell relative grid items-center gap-8 py-12 md:py-16 lg:min-h-[530px] lg:grid-cols-[0.96fr_1.04fr] lg:gap-10 lg:py-14">
            <div className="relative z-10 max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/75 px-3.5 py-2 text-xs font-bold text-brand-800 shadow-sm sm:text-sm">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-gold-100 text-brand-800">
                  <MapPin size={14} />
                </span>
                {hero('eyebrow')}
              </div>
              <h1
                className={`max-w-[680px] font-extrabold text-brand-950 ${locale === 'bn' ? 'text-[2rem] leading-[1.5] tracking-normal sm:text-[2.75rem] lg:text-[3.1rem]' : 'text-[2.25rem] leading-[1.28] tracking-[-0.04em] sm:text-5xl sm:leading-[1.2] lg:text-[3.45rem]'}`}
              >
                {hero('titleStart')}{' '}
                <span className="relative inline-block text-brand-600">
                  {hero('titleHighlight')}
                  <span className="absolute -bottom-1 left-0 -z-10 h-3 w-full rounded-full bg-gold-300/70" />
                </span>{' '}
                {hero('titleEnd')}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg sm:leading-9">
                {hero('description')}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/#find-tutors"
                  className="button-primary min-h-[54px] px-6"
                >
                  <Search size={19} />
                  {hero('findButton')}
                </Link>
                <Link
                  href="/#guardian"
                  className="button-secondary min-h-[54px] px-6"
                >
                  <UserRoundPlus size={19} />
                  {hero('postButton')}
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-brand-800">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck size={18} className="text-brand-600" />
                  {hero('trustVerified')}
                </span>
                <span className="inline-flex items-center gap-2">
                  <UsersRound size={18} className="text-brand-600" />
                  {hero('trustSafe')}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Headphones size={18} className="text-brand-600" />
                  {hero('trustSupport')}
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[620px] lg:ml-auto">
              <div className="hero-image-frame">
                <Image
                  src="/images/tutor-hero.webp"
                  alt={hero('imageAlt')}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-white/80 bg-white/95 p-4 shadow-soft backdrop-blur sm:bottom-5 sm:left-auto sm:right-5 sm:max-w-[220px] sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold-100 text-brand-800">
                    <GraduationCap size={23} />
                  </span>
                  <span>
                    <span className="block text-base font-extrabold leading-6 text-brand-950">
                      {hero('imageBadgeTitle')}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-brand-700">
                      {hero('imageBadgeText')}
                    </span>
                  </span>
                </div>
              </div>
              <div className="pointer-events-none absolute -right-5 -top-5 -z-10 hidden h-36 w-36 rounded-full border-[18px] border-gold-300/50 lg:block" />
            </div>
          </div>
        </section>

        <TutorSearch />

        <section
          className="page-shell pb-16 pt-16 sm:pb-20 sm:pt-20"
          id="subjects"
        >
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="section-eyebrow">{subjectsText('eyebrow')}</span>
              <h2 className="section-title mt-3">{subjectsText('title')}</h2>
              <p className="section-description mt-2">
                {subjectsText('description')}
              </p>
            </div>
            <Link
              href="/#find-tutors"
              className="inline-flex items-center gap-2 self-start text-sm font-bold text-brand-700 transition hover:text-brand-950 sm:self-auto"
            >
              {subjectsText('viewAll')} <ArrowRight size={17} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {subjects.map((subject) => {
              const Icon = subject.icon;
              return (
                <Link
                  key={subject.key}
                  href={`/tutors?subject=${subject.key}`}
                  className={`subject-card subject-${subject.tone}`}
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/80 shadow-sm">
                    <Icon size={25} strokeWidth={2.1} />
                  </span>
                  <span className="mt-3 text-[15px] font-bold leading-6 text-ink">
                    {subjectsText(subject.key)}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section
          id="how-it-works"
          className="scroll-mt-28 bg-[#F2F8F4] py-16 sm:py-20"
        >
          <div className="page-shell">
            <SectionHeading
              eyebrow={how('eyebrow')}
              title={how('title')}
              description={how('description')}
            />
            <div className="grid gap-4 md:grid-cols-3">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <article key={step.key} className="step-card">
                    <div className="flex items-center justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-100 text-brand-700">
                        <Icon size={27} strokeWidth={2} />
                      </span>
                      <span className="text-4xl font-black tracking-tight text-brand-100">
                        {new Intl.NumberFormat(locale, {
                          minimumIntegerDigits: 2,
                          useGrouping: false,
                        }).format(index + 1)}
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-extrabold text-brand-950">
                      {how(`${step.key}Title`)}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {how(`${step.key}Text`)}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="about" className="page-shell scroll-mt-28 py-16 sm:py-20">
          <SectionHeading
            eyebrow={benefitsText('eyebrow')}
            title={benefitsText('title')}
            description={benefitsText('description')}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article key={benefit.key} className="benefit-card">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                    <Icon size={25} strokeWidth={2} />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold leading-7 text-brand-950">
                    {benefitsText(`${benefit.key}Title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {benefitsText(`${benefit.key}Text`)}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="become-tutor"
          className="page-shell scroll-mt-28 pb-16 sm:pb-20"
        >
          <div className="relative overflow-hidden rounded-[2rem] bg-brand-950 px-6 py-9 text-white shadow-soft sm:px-10 sm:py-12 lg:px-14">
            <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[42px] border-brand-800/70" />
            <div className="pointer-events-none absolute -bottom-28 left-[36%] h-64 w-64 rounded-full bg-brand-800/50 blur-3xl" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-brand-100">
                  {cta('eyebrow')}
                </span>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {cta('title')}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                  {cta('description')}
                </p>
              </div>
              <Link
                href="/register"
                className="button-gold min-h-[56px] justify-center px-6"
              >
                <GraduationCap size={20} />
                {cta('button')}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        <section
          id="guardian"
          className="page-shell scroll-mt-28 pb-16 sm:pb-20"
        >
          <div className="grid items-center gap-6 rounded-3xl border border-brand-100 bg-brand-50/70 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:px-10">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-brand-700 shadow-sm">
                <UsersRound size={24} />
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-brand-950">
                  {cta('guardianTitle')}
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {cta('guardianText')}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                href="/#find-tutors"
                className="button-primary min-h-[52px] justify-center px-6"
              >
                <Search size={18} />
                {cta('guardianButton')}
              </Link>
              <Link
                href="/register"
                className="button-secondary min-h-[52px] justify-center px-6"
              >
                <UserRoundPlus size={18} />
                {cta('guardianPostButton')}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-brand-950/10 bg-white">
        <div className="page-shell grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">
              {footer('tagline')}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
              <MapPin size={16} />
              {footer('location')}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-brand-950">
              {footer('platform')}
            </h3>
            <div className="mt-4 flex flex-col items-start gap-3 text-sm text-slate-600">
              <Link href="/#find-tutors" className="footer-link">
                {footer('findTutors')}
              </Link>
              <Link href="/#guardian" className="footer-link">
                {footer('postTuition')}
              </Link>
              <Link href="/#how-it-works" className="footer-link">
                {footer('howItWorks')}
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-brand-950">
              {footer('support')}
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              {footer('disclaimer')}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
              {footer('contactText')}
            </p>
          </div>
        </div>
        <div className="border-t border-brand-950/10">
          <div className="page-shell flex flex-col gap-2 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} Teacher Khuji. {footer('copyright')}
            </span>
            <span>{footer('disclaimer')}</span>
          </div>
        </div>
      </footer>
    </>
  );
}

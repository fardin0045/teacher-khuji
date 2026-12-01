import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { GuardianShell } from '@/components/guardian/guardian-shell';
import { TuitionRequestWizard } from '@/components/guardian/tuition-request-wizard';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'tuitionForm' });
  return { title: t('pageTitle'), robots: { index: false, follow: false } };
}

export default async function NewTuitionRequestPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('tuitionForm');

  return (
    <GuardianShell activeKey="tuition" title={t('pageTitle')} description={t('pageDescription')}>
      <TuitionRequestWizard />
    </GuardianShell>
  );
}

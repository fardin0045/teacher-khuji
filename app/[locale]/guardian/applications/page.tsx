import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { MessageSquareText } from 'lucide-react';
import { GuardianEmptyPage } from '@/components/guardian/guardian-empty-page';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'guardian' });
  return { title: t('applicationsTitle'), robots: { index: false, follow: false } };
}

export default async function GuardianApplicationsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('guardian');
  return <GuardianEmptyPage activeKey="applications" title={t('applicationsTitle')} description={t('applicationsDescription')} emptyTitle={t('applicationsEmptyTitle')} emptyDescription={t('applicationsEmptyDescription')} actionLabel={t('postTuition')} actionHref="/guardian/tuition/new" icon={<MessageSquareText size={30} />} note={t('dataConnectionNote')} />;
}

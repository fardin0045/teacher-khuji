import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CalendarDays } from 'lucide-react';
import { GuardianEmptyPage } from '@/components/guardian/guardian-empty-page';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'guardian' });
  return { title: t('bookingsTitle'), robots: { index: false, follow: false } };
}

export default async function GuardianBookingsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('guardian');
  return <GuardianEmptyPage activeKey="bookings" title={t('bookingsTitle')} description={t('bookingsDescription')} emptyTitle={t('bookingsEmptyTitle')} emptyDescription={t('bookingsEmptyDescription')} actionLabel={t('postTuition')} actionHref="/guardian/tuition/new" icon={<CalendarDays size={30} />} note={t('dataConnectionNote')} />;
}

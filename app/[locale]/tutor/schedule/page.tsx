import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CalendarDays } from 'lucide-react';
import { TutorEmptyPage } from '@/components/tutor/tutor-empty-page';

type PageProps = { params: Promise<{ locale: string }> };

export default async function TutorSchedulePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('tutorPortal');
  return (
    <TutorEmptyPage
      activeKey="schedule"
      title={t('scheduleTitle')}
      description={t('scheduleDescription')}
      emptyTitle={t('scheduleEmptyTitle')}
      emptyDescription={t('scheduleEmptyDescription')}
      actionLabel={t('registerNow')}
      actionHref="/tutor/register"
      icon={<CalendarDays size={30} />}
      note={t('previewNote')}
    />
  );
}

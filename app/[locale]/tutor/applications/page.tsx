import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ClipboardList } from 'lucide-react';
import { TutorEmptyPage } from '@/components/tutor/tutor-empty-page';

type PageProps = { params: Promise<{ locale: string }> };

export default async function TutorApplicationsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('tutorPortal');
  return (
    <TutorEmptyPage
      activeKey="applications"
      title={t('applicationsTitle')}
      description={t('applicationsDescription')}
      emptyTitle={t('applicationsEmptyTitle')}
      emptyDescription={t('applicationsEmptyDescription')}
      actionLabel={t('opportunitiesActionTitle')}
      actionHref="/tutor/opportunities"
      icon={<ClipboardList size={30} />}
      note={t('previewNote')}
    />
  );
}

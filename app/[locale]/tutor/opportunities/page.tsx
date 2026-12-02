import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Search } from 'lucide-react';
import { TutorEmptyPage } from '@/components/tutor/tutor-empty-page';

type PageProps = { params: Promise<{ locale: string }> };

export default async function TutorOpportunitiesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('tutorPortal');
  return (
    <TutorEmptyPage
      activeKey="opportunities"
      title={t('opportunitiesTitle')}
      description={t('opportunitiesDescription')}
      emptyTitle={t('opportunitiesEmptyTitle')}
      emptyDescription={t('opportunitiesEmptyDescription')}
      actionLabel={t('changePreferences')}
      actionHref="/tutor/register"
      icon={<Search size={30} />}
      note={t('previewNote')}
    />
  );
}

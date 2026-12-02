import { getTranslations, setRequestLocale } from 'next-intl/server';
import { UserRound } from 'lucide-react';
import { TutorEmptyPage } from '@/components/tutor/tutor-empty-page';

type PageProps = { params: Promise<{ locale: string }> };

export default async function TutorProfilePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('tutorPortal');
  return (
    <TutorEmptyPage
      activeKey="profile"
      title={t('profileTitle')}
      description={t('profileDescription')}
      emptyTitle={t('profileEmptyTitle')}
      emptyDescription={t('profileEmptyDescription')}
      actionLabel={t('registerNow')}
      actionHref="/tutor/register"
      icon={<UserRound size={30} />}
      note={t('previewNote')}
    />
  );
}

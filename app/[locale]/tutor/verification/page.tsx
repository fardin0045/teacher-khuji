import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ShieldCheck } from 'lucide-react';
import { TutorEmptyPage } from '@/components/tutor/tutor-empty-page';

type PageProps = { params: Promise<{ locale: string }> };

export default async function TutorVerificationPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('tutorPortal');
  return (
    <TutorEmptyPage
      activeKey="verification"
      title={t('verificationTitle')}
      description={t('verificationDescription')}
      emptyTitle={t('verificationEmptyTitle')}
      emptyDescription={t('verificationEmptyDescription')}
      actionLabel={t('registerNow')}
      actionHref="/tutor/register"
      icon={<ShieldCheck size={30} />}
      note={t('previewNote')}
    />
  );
}

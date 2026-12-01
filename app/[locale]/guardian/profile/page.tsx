import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { UserRound } from 'lucide-react';
import { GuardianEmptyPage } from '@/components/guardian/guardian-empty-page';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'guardian' });
  return { title: t('profileTitle'), robots: { index: false, follow: false } };
}

export default async function GuardianProfilePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('guardian');
  return <GuardianEmptyPage activeKey="profile" title={t('profileTitle')} description={t('profileDescription')} emptyTitle={t('profileEmptyTitle')} emptyDescription={t('profileEmptyDescription')} actionLabel={t('registerGuardian')} actionHref="/guardian/register" icon={<UserRound size={30} />} note={t('accountConnectionNote')} />;
}

import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AdminRecordsPage } from '@/components/admin/admin-records-page';
import type { AdminRecord } from '@/components/admin/admin-record-table';

type PageProps = { params: Promise<{ locale: string }> };

export default async function AdminVerificationsPage({ params }: PageProps) {
  const { locale } = await params; setRequestLocale(locale);
  const t = await getTranslations('admin.records');
  const rows: AdminRecord[] = [
    { id: 'TK-V-1024', primary: t('verificationOnePrimary'), secondary: t('verificationOneSecondary'), date: t('verificationOneDate'), status: 'pending', details: [t('verificationOneDetailOne'), t('verificationOneDetailTwo'), t('verificationOneDetailThree')] },
    { id: 'TK-V-1025', primary: t('verificationTwoPrimary'), secondary: t('verificationTwoSecondary'), date: t('verificationTwoDate'), status: 'reviewing', details: [t('verificationTwoDetailOne'), t('verificationTwoDetailTwo'), t('verificationTwoDetailThree')] },
    { id: 'TK-V-1021', primary: t('verificationThreePrimary'), secondary: t('verificationThreeSecondary'), date: t('verificationThreeDate'), status: 'approved', details: [t('verificationThreeDetailOne'), t('verificationThreeDetailTwo')] },
    { id: 'TK-V-1018', primary: t('verificationFourPrimary'), secondary: t('verificationFourSecondary'), date: t('verificationFourDate'), status: 'rejected', details: [t('verificationFourDetailOne'), t('verificationFourDetailTwo')] },
  ];
  return <AdminRecordsPage activeKey="verifications" titleKey="verificationsTitle" descriptionKey="verificationsDescription" rows={rows} />;
}

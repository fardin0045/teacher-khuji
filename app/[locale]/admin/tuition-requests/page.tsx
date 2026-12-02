import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AdminRecordsPage } from '@/components/admin/admin-records-page';
import type { AdminRecord } from '@/components/admin/admin-record-table';
type PageProps = { params: Promise<{ locale: string }> };
export default async function AdminTuitionRequestsPage({ params }: PageProps) {
  const { locale } = await params; setRequestLocale(locale);
  const t = await getTranslations('admin.records');
  const rows: AdminRecord[] = [
    { id: 'TK-R-2081', primary: t('requestOnePrimary'), secondary: t('requestOneSecondary'), date: t('requestOneDate'), status: 'pending', details: [t('requestOneDetailOne'), t('requestOneDetailTwo'), t('requestOneDetailThree')] },
    { id: 'TK-R-2078', primary: t('requestTwoPrimary'), secondary: t('requestTwoSecondary'), date: t('requestTwoDate'), status: 'reviewing', details: [t('requestTwoDetailOne'), t('requestTwoDetailTwo')] },
    { id: 'TK-R-2072', primary: t('requestThreePrimary'), secondary: t('requestThreeSecondary'), date: t('requestThreeDate'), status: 'published', details: [t('requestThreeDetailOne'), t('requestThreeDetailTwo')] },
    { id: 'TK-R-2069', primary: t('requestFourPrimary'), secondary: t('requestFourSecondary'), date: t('requestFourDate'), status: 'closed', details: [t('requestFourDetailOne'), t('requestFourDetailTwo')] },
  ];
  return <AdminRecordsPage activeKey="tuitionRequests" titleKey="tuitionRequestsTitle" descriptionKey="tuitionRequestsDescription" rows={rows} />;
}

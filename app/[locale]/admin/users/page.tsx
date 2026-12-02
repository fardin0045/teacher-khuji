import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AdminRecordsPage } from '@/components/admin/admin-records-page';
import type { AdminRecord } from '@/components/admin/admin-record-table';
type PageProps = { params: Promise<{ locale: string }> };
export default async function AdminUsersPage({ params }: PageProps) {
  const { locale } = await params; setRequestLocale(locale);
  const t = await getTranslations('admin.records');
  const rows: AdminRecord[] = [
    { id: 'TK-U-1001', primary: t('userOnePrimary'), secondary: t('userOneSecondary'), date: t('userOneDate'), status: 'active', details: [t('userOneDetailOne'), t('userOneDetailTwo')] },
    { id: 'TK-U-1002', primary: t('userTwoPrimary'), secondary: t('userTwoSecondary'), date: t('userTwoDate'), status: 'pending', details: [t('userTwoDetailOne'), t('userTwoDetailTwo')] },
    { id: 'TK-U-1003', primary: t('userThreePrimary'), secondary: t('userThreeSecondary'), date: t('userThreeDate'), status: 'active', details: [t('userThreeDetailOne'), t('userThreeDetailTwo')] },
    { id: 'TK-U-1004', primary: t('userFourPrimary'), secondary: t('userFourSecondary'), date: t('userFourDate'), status: 'suspended', details: [t('userFourDetailOne'), t('userFourDetailTwo')] },
  ];
  return <AdminRecordsPage activeKey="users" titleKey="usersTitle" descriptionKey="usersDescription" rows={rows} />;
}

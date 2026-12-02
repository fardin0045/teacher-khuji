import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AdminRecordsPage } from '@/components/admin/admin-records-page';
import type { AdminRecord } from '@/components/admin/admin-record-table';
type PageProps = { params: Promise<{ locale: string }> };
export default async function AdminComplaintsPage({ params }: PageProps) {
  const { locale } = await params; setRequestLocale(locale);
  const t = await getTranslations('admin.records');
  const rows: AdminRecord[] = [
    { id: 'TK-C-3008', primary: t('complaintOnePrimary'), secondary: t('complaintOneSecondary'), date: t('complaintOneDate'), status: 'open', details: [t('complaintOneDetailOne'), t('complaintOneDetailTwo'), t('complaintOneDetailThree')] },
    { id: 'TK-C-3005', primary: t('complaintTwoPrimary'), secondary: t('complaintTwoSecondary'), date: t('complaintTwoDate'), status: 'inProgress', details: [t('complaintTwoDetailOne'), t('complaintTwoDetailTwo')] },
    { id: 'TK-C-2998', primary: t('complaintThreePrimary'), secondary: t('complaintThreeSecondary'), date: t('complaintThreeDate'), status: 'resolved', details: [t('complaintThreeDetailOne'), t('complaintThreeDetailTwo')] },
  ];
  return <AdminRecordsPage activeKey="complaints" titleKey="complaintsTitle" descriptionKey="complaintsDescription" rows={rows} />;
}

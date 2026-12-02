import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AdminRecordsPage } from '@/components/admin/admin-records-page';
import type { AdminRecord } from '@/components/admin/admin-record-table';
type PageProps = { params: Promise<{ locale: string }> };
export default async function AdminPaymentsPage({ params }: PageProps) {
  const { locale } = await params; setRequestLocale(locale);
  const t = await getTranslations('admin.records');
  const rows: AdminRecord[] = [
    { id: 'TK-P-5008', primary: t('paymentOnePrimary'), secondary: t('paymentOneSecondary'), date: t('paymentOneDate'), status: 'pending', details: [t('paymentOneDetailOne'), t('paymentOneDetailTwo'), t('paymentOneDetailThree')] },
    { id: 'TK-P-5004', primary: t('paymentTwoPrimary'), secondary: t('paymentTwoSecondary'), date: t('paymentTwoDate'), status: 'paid', details: [t('paymentTwoDetailOne'), t('paymentTwoDetailTwo')] },
    { id: 'TK-P-4999', primary: t('paymentThreePrimary'), secondary: t('paymentThreeSecondary'), date: t('paymentThreeDate'), status: 'refunded', details: [t('paymentThreeDetailOne'), t('paymentThreeDetailTwo')] },
  ];
  return <AdminRecordsPage activeKey="payments" titleKey="paymentsTitle" descriptionKey="paymentsDescription" rows={rows} />;
}

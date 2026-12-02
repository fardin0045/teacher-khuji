import { getLocale, getTranslations } from 'next-intl/server';
import { AdminShell, type AdminNavKey } from '@/components/admin/admin-shell';
import { AdminRecordTable, type AdminRecord, type AdminRecordStatus } from '@/components/admin/admin-record-table';

type AdminRecordsPageProps = {
  activeKey: AdminNavKey;
  titleKey: string;
  descriptionKey: string;
  rows: AdminRecord[];
};

const statusKeys: AdminRecordStatus[] = [
  'pending', 'reviewing', 'approved', 'rejected', 'active', 'suspended',
  'open', 'inProgress', 'resolved', 'paid', 'refunded', 'published', 'closed',
];

export async function AdminRecordsPage({ activeKey, titleKey, descriptionKey, rows }: AdminRecordsPageProps) {
  const t = await getTranslations('admin');
  const locale = await getLocale();
  const statusLabels = Object.fromEntries(statusKeys.map((key) => [key, t(`statuses.${key}`)])) as Record<AdminRecordStatus, string>;

  return (
    <AdminShell activeKey={activeKey} title={t(titleKey)} description={t(descriptionKey)}>
      <AdminRecordTable
        rows={rows}
        searchPlaceholder={t('searchPlaceholder')}
        filterLabel={t('filterLabel')}
        allLabel={t('allStatuses')}
        viewLabel={t('viewDetails')}
        closeLabel={t('closeDetails')}
        emptyTitle={t('emptyTitle')}
        emptyDescription={t('emptyDescription')}
        detailTitle={t('detailTitle')}
        columns={{
          primary: t('columns.primary'),
          secondary: t('columns.secondary'),
          date: t('columns.date'),
          status: t('columns.status'),
          action: t('columns.action'),
        }}
        statusLabels={statusLabels}
        locale={locale}
      />
    </AdminShell>
  );
}

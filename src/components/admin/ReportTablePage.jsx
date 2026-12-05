import AdminLayout from '@/components/layout/AdminLayout.jsx'
import BackHeader from '@/components/admin/BackHeader.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import SearchableDataTable from '@/components/admin/SearchableDataTable.jsx'

export const exportColumn = {
  header: 'Action',
  render: () => (
    <RowActions>
      <IconAction icon="export" label="Export" inline />
    </RowActions>
  ),
}

// Shared shell of the report detail screens: back header + searchable table with an Export column.
export default function ReportTablePage({ title, columns, rows, filterKey, filterLabel }) {
  return (
    <AdminLayout>
      <PageHeading title="Report">
        <BackHeader to="/admin/report" title={title} />
      </PageHeading>
      <SearchableDataTable columns={[...columns, exportColumn]} rows={rows} filterKey={filterKey} filterLabel={filterLabel} />
    </AdminLayout>
  )
}

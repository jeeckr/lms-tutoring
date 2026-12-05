import AdminLayout from '@/components/layout/AdminLayout.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import ListToolbar from '@/components/admin/ListToolbar.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import SearchableDataTable from '@/components/admin/SearchableDataTable.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { classes } from '@/data/admin.js'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Subject Name', key: 'subject' },
  { header: 'Tutor Name', key: 'tutor' },
  { header: 'Total Classes', key: 'totalClasses' },
  { header: 'Status', render: (row) => <StatusText status={row.status} /> },
  {
    header: 'Action',
    render: (row) => (
      <RowActions>
        <IconAction icon="eye" label="View" to={`/admin/classes/${row.id}`} />
      </RowActions>
    ),
  },
]

export default function ClassList() {
  return (
    <AdminLayout>
      <PageHeading title="Classes">
        <ListToolbar title="Subjects Lists" count={`${classes.length} Subjects`} actionLabel="Add Class" actionTo="/admin/classes/new" />
      </PageHeading>
      <SearchableDataTable columns={COLUMNS} rows={classes} filterKey="status" filterLabel="Filter by status" />
    </AdminLayout>
  )
}

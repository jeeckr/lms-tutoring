import AdminLayout from '@/components/layout/AdminLayout.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import ListToolbar from '@/components/admin/ListToolbar.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import SearchableDataTable from '@/components/admin/SearchableDataTable.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { dashboardStats, parents } from '@/data/admin.js'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Name', key: 'name' },
  { header: 'Email', key: 'email' },
  { header: 'Total Children', key: 'children' },
  { header: 'Total Subjects Enrolled', key: 'subjects' },
  { header: 'Status Account', render: (row) => <StatusText status={row.status} /> },
  {
    header: 'Action',
    render: (row) => (
      <RowActions>
        <IconAction icon="eye" label="View" to={`/admin/users/parents/${row.id}`} />
        <IconAction icon="pencil" label="Edit" to={`/admin/users/parents/${row.id}/edit`} />
      </RowActions>
    ),
  },
]

export default function ParentList() {
  return (
    <AdminLayout>
      <PageHeading title="User Management">
        <ListToolbar
          title="Parents Lists"
          count={`${dashboardStats.parents} Parents`}
          actionLabel="Add New Parent"
          actionTo="/admin/users/parents/new"
        />
      </PageHeading>
      <SearchableDataTable columns={COLUMNS} rows={parents} filterKey="status" filterLabel="Filter by status" />
    </AdminLayout>
  )
}

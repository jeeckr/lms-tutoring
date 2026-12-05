import AdminLayout from '@/components/layout/AdminLayout.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import ListToolbar from '@/components/admin/ListToolbar.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import SearchableDataTable from '@/components/admin/SearchableDataTable.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { dashboardStats, students } from '@/data/admin.js'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Name', key: 'name' },
  { header: 'Subjects Enrolled', key: 'subjectsEnrolled' },
  { header: 'Email', key: 'email' },
  { header: 'Password', key: 'password' },
  {
    header: 'Parents',
    render: (row) => (
      <>
        <span>{row.parent?.name ?? '-'}</span>
        <p className="text-[#8a8a8a]">{row.parent?.email ?? row.parentEmail}</p>
      </>
    ),
  },
  { header: 'Status Account', render: (row) => <StatusText status={row.status} /> },
  {
    header: 'Action',
    render: (row) => (
      <RowActions>
        <IconAction icon="eye" label="View" to={`/admin/users/students/${row.id}`} />
        <IconAction icon="pencil" label="Edit" to={`/admin/users/students/${row.id}/edit`} />
      </RowActions>
    ),
  },
]

export default function StudentList() {
  return (
    <AdminLayout>
      <PageHeading title="User Management">
        <ListToolbar
          title="Student Lists"
          count={`${dashboardStats.students} Students`}
          actionLabel="Add New Student"
          actionTo="/admin/users/students/new"
        />
      </PageHeading>
      <SearchableDataTable columns={COLUMNS} rows={students} filterKey="status" filterLabel="Filter by status" />
    </AdminLayout>
  )
}

import AdminLayout from '@/components/layout/AdminLayout.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import ListToolbar from '@/components/admin/ListToolbar.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import SearchableDataTable from '@/components/admin/SearchableDataTable.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { tutors } from '@/data/admin.js'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Name', key: 'name' },
  { header: 'Email', key: 'email' },
  { header: 'Total Subject', key: 'totalSubjects' },
  { header: 'Replay Compliance', key: 'replayCompliance' },
  { header: 'Avg Attendance', key: 'avgAttendance' },
  { header: 'Status Account', render: (row) => <StatusText status={row.status} /> },
  {
    header: 'Action',
    render: (row) => (
      <RowActions>
        <IconAction icon="eye" label="View" to={`/admin/users/tutors/${row.id}`} />
        <IconAction icon="pencil" label="Edit" to={`/admin/users/tutors/${row.id}/edit`} />
      </RowActions>
    ),
  },
]

export default function TutorList() {
  return (
    <AdminLayout>
      <PageHeading title="User Management">
        <ListToolbar
          title="Tutor Lists"
          count="1,234 Tutor"
          actionLabel="Add New Tutor"
          actionTo="/admin/users/tutors/new"
        />
      </PageHeading>
      <SearchableDataTable columns={COLUMNS} rows={tutors} />
    </AdminLayout>
  )
}

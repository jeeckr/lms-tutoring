import AdminLayout from '@/components/layout/AdminLayout.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import ListToolbar from '@/components/admin/ListToolbar.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import SearchableDataTable from '@/components/admin/SearchableDataTable.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { dashboardStats, tutors } from '@/data/admin.js'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  {
    header: 'Name',
    key: 'name',
    render: (row) => (
      <span className="flex items-center gap-3 min-w-[200px]">
        <img src={row.photo} alt="" className="size-9 shrink-0 rounded-full bg-white object-cover object-top" />
        <span>{row.name}</span>
      </span>
    ),
  },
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
          count={`${dashboardStats.tutors} Tutors`}
          actionLabel="Add New Tutor"
          actionTo="/admin/users/tutors/new"
        />
      </PageHeading>
      <SearchableDataTable columns={COLUMNS} rows={tutors} filterKey="status" filterLabel="Filter by status" />
    </AdminLayout>
  )
}

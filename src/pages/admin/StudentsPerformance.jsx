import AdminLayout from '@/components/layout/AdminLayout.jsx'
import GroupLabel from '@/components/admin/GroupLabel.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import ListToolbar from '@/components/admin/ListToolbar.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import SearchableDataTable from '@/components/admin/SearchableDataTable.jsx'
import { studentsPerformance } from '@/data/admin.js'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Student Name', key: 'student' },
  {
    header: 'Parent Name',
    render: (row) => (
      <>
        {row.parentName}
        <p className="text-[#4E4B4B]">{row.parentEmail}</p>
      </>
    ),
  },
  { header: 'Subject Name', key: 'subject' },
  { header: 'Group Class', render: (row) => <GroupLabel group={row.group} form={row.form} /> },
  { header: 'Avg Quiz Score', key: 'quiz' },
  { header: 'Overall Attendance', key: 'attendance' },
  { header: 'Last Active', key: 'lastActive' },
  {
    header: 'Action',
    render: () => (
      <RowActions>
        <IconAction icon="eye" label="View" to="/admin/users/students/1" />
      </RowActions>
    ),
  },
]

export default function StudentsPerformance() {
  return (
    <AdminLayout>
      <PageHeading title="Students Performance">
        <ListToolbar title="Student Lists" count="1,234 student" />
      </PageHeading>
      <SearchableDataTable columns={COLUMNS} rows={studentsPerformance} />
    </AdminLayout>
  )
}

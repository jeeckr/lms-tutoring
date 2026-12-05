import GroupLabel from '@/components/admin/GroupLabel.jsx'
import ReportTablePage from '@/components/admin/ReportTablePage.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { classAttendanceRows } from '@/data/admin.js'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Tutor Name', key: 'tutor' },
  { header: 'Subject Enrolled', key: 'subject' },
  { header: 'Class', render: (row) => <GroupLabel group={row.group} form={row.form} /> },
  { header: 'Class Date', key: 'date' },
  { header: 'Class Time', key: 'time' },
  { header: 'Total Student', key: 'totalStudents' },
  {
    header: 'Attendance',
    render: (row) => (
      <>
        <div>
          <span className="text-[#8a8a8a]">Attend:</span> {row.attend}
        </div>
        <div>
          <span className="text-[#8a8a8a]">Absent:</span> {row.absent}
        </div>
      </>
    ),
  },
  { header: 'Class Status', render: (row) => <StatusText status={row.status} /> },
]

export default function ReportClassAttendance() {
  return <ReportTablePage title="Class Attendance" columns={COLUMNS} rows={classAttendanceRows} filterKey="status" filterLabel="Filter by class status" />
}

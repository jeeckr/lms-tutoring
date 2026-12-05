import ReportTablePage from '@/components/admin/ReportTablePage.jsx'
import { studentPerformanceRows } from '@/data/admin.js'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Student Name', key: 'student' },
  { header: 'Subject Enrolled', key: 'subject' },
  { header: 'Avg Quiz Score', key: 'quiz' },
  { header: 'Attendance %', key: 'attendance' },
  { header: 'Subject Progress', key: 'progress' },
  { header: 'Replays Watch', key: 'replays' },
  { header: 'Engagement Alerts', key: 'alert' },
]

export default function ReportStudentPerformance() {
  return <ReportTablePage title="Student Performance" columns={COLUMNS} rows={studentPerformanceRows} filterKey="subject" filterLabel="Filter by subject" />
}

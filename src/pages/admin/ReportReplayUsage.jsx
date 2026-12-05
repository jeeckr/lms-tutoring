import GroupLabel from '@/components/admin/GroupLabel.jsx'
import ReportTablePage from '@/components/admin/ReportTablePage.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { replayUsageRows } from '@/data/admin.js'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Tutor Name', key: 'tutor' },
  { header: 'Subject Enrolled', key: 'subject' },
  { header: 'Class', render: (row) => <GroupLabel group={row.group} form={row.form} /> },
  { header: 'Replay Upload Status', key: 'uploadStatus', render: (row) => <StatusText status={row.uploadStatus} /> },
  { header: 'Replay Expiry Date (14 days)', key: 'expiry' },
  { header: 'Total Views Count', key: 'views' },
  { header: 'Replay Access Status', render: (row) => <StatusText status={row.access} /> },
]

export default function ReportReplayUsage() {
  return <ReportTablePage title="Replay Usage" columns={COLUMNS} rows={replayUsageRows} filterKey="uploadStatus" filterLabel="Filter by upload status" />
}

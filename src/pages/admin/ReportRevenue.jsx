import ReportTablePage from '@/components/admin/ReportTablePage.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { revenueRows } from '@/data/admin.js'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Student Name', key: 'student' },
  { header: 'Subscription Start Date', key: 'start' },
  { header: 'Subscription End Date', key: 'end' },
  { header: 'Subscription Plan', key: 'plan' },
  { header: 'Amount', key: 'amount' },
  { header: 'Payment Method', key: 'method' },
  { header: 'Status', render: (row) => <StatusText status={row.status} /> },
]

export default function ReportRevenue() {
  return <ReportTablePage title="Revenue (Subscription)" columns={COLUMNS} rows={revenueRows} filterKey="status" filterLabel="Filter by payment status" />
}

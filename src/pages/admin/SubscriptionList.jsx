import AdminLayout from '@/components/layout/AdminLayout.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import ListToolbar from '@/components/admin/ListToolbar.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import SearchableDataTable from '@/components/admin/SearchableDataTable.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { dashboardStats, subscriptions } from '@/data/admin.js'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Student Name', key: 'student' },
  { header: 'Parent Name', key: 'parent' },
  { header: 'Subscription Plan', key: 'plan' },
  { header: 'Start Date - End Date', key: 'period' },
  { header: 'Status', render: (row) => <StatusText status={row.status} /> },
  { header: 'Amount', key: 'amount' },
  {
    header: 'Action',
    render: (row) => (
      <RowActions>
        <IconAction icon="eye" label="View" to={`/admin/subscriptions/${row.id}`} />
        <IconAction icon="pencil" label="Edit" to={`/admin/subscriptions/${row.id}/edit`} />
      </RowActions>
    ),
  },
]

export default function SubscriptionList() {
  return (
    <AdminLayout>
      <PageHeading title="Subscription">
        <ListToolbar
          title="Subscription Lists"
          count={`${dashboardStats.activeSubscriptions} Active Subscriptions`}
          actionLabel="Add Subscription"
          actionTo="/admin/subscriptions/new"
        />
      </PageHeading>
      <SearchableDataTable columns={COLUMNS} rows={subscriptions} filterKey="status" filterLabel="Filter by status" />
    </AdminLayout>
  )
}

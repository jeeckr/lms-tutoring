import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import ListToolbar from '@/components/admin/ListToolbar.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import SearchableDataTable from '@/components/admin/SearchableDataTable.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import TicketModal from '@/components/admin/TicketModal.jsx'
import { tickets } from '@/data/admin.js'

export default function CustomerSupport() {
  const [selected, setSelected] = useState(null)

  const columns = [
    { header: 'No', render: (_row, i) => i + 1 },
    { header: 'Ticket ID', key: 'code' },
    { header: 'User Name', key: 'user' },
    { header: 'User Type', key: 'userType' },
    { header: 'Category', key: 'category' },
    { header: 'Priority', render: (row) => <StatusText status={row.priority} />, key: 'priority' },
    { header: 'Status', render: (row) => <StatusText status={row.status} />, key: 'status' },
    { header: 'Created On', key: 'createdOn' },
    {
      header: 'Action',
      render: (row) => (
        <RowActions>
          <IconAction icon="eye" label="View" onClick={() => setSelected(row)} />
        </RowActions>
      ),
    },
  ]

  return (
    <AdminLayout>
      <PageHeading title="Customer Support">
        <ListToolbar title="Ticket List" count={`${tickets.length} Tickets`} />
      </PageHeading>
      <SearchableDataTable columns={columns} rows={tickets} filterKey="status" filterLabel="Filter by ticket status" />
      <TicketModal ticket={selected} onClose={() => setSelected(null)} />
    </AdminLayout>
  )
}

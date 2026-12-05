import { useState } from 'react'
import { useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import BackHeader from '@/components/admin/BackHeader.jsx'
import ConfirmModal from '@/components/admin/ConfirmModal.jsx'
import DataTable from '@/components/admin/DataTable.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import SectionHeading from '@/components/admin/SectionHeading.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import SubscriptionOverview from '@/components/admin/SubscriptionOverview.jsx'
import SummaryCard, { SummaryDivider, SummaryRow, SummaryStatus } from '@/components/admin/SummaryCard.jsx'
import { getClassDetail } from '@/data/admin.js'

function ClassView({ detail }) {
  const [sessions, setSessions] = useState(detail.sessions)
  const [toDelete, setToDelete] = useState(null)

  const columns = [
    { header: 'No', render: (_row, i) => i + 1 },
    { header: 'Group Class', key: 'group' },
    { header: 'Form', key: 'form' },
    { header: 'Latest Topic', key: 'topic' },
    { header: 'Date', key: 'date' },
    { header: 'Time', key: 'time' },
    { header: 'Status', render: (row) => <StatusText status={row.status} /> },
    {
      header: 'Action',
      render: (row) => (
        <RowActions>
          <IconAction icon="pencil" label="Edit" to={`/admin/classes/${detail.id}/edit`} />
          <IconAction icon="trash" label="Delete" onClick={() => setToDelete(row)} />
        </RowActions>
      ),
    },
  ]

  const confirmDelete = () => {
    setSessions((prev) => prev.filter((s) => s.id !== toDelete.id))
    setToDelete(null)
  }

  return (
    <>
      <div className="space-y-10">
        <SummaryCard>
          <SummaryRow image={detail.tutor.photo} label="Tutor Name">
            {detail.tutor.name}
          </SummaryRow>
          <SummaryRow label="Subject">{detail.subject}</SummaryRow>
          <SummaryDivider />
          <SummaryStatus status={detail.status} />
        </SummaryCard>

        <SubscriptionOverview info={detail.info} subjects={detail.covered} coveredTitle="Topics Covered" coveredUnit="Topics" />

        <div className="space-y-5">
          <SectionHeading title="Classes Lists" subtitle={`${sessions.length} sessions`} titleClassName="text-gray-100 font-[600]" />
          <DataTable columns={columns} rows={sessions} />
        </div>
      </div>

      <ConfirmModal
        open={Boolean(toDelete)}
        danger
        title="Delete class"
        message={toDelete ? `Delete ${toDelete.group} (${toDelete.date})? This cannot be undone.` : ''}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onClose={() => setToDelete(null)}
      />
    </>
  )
}

export default function ClassDetail() {
  const { classId } = useParams()
  const detail = getClassDetail(classId)
  return (
    <AdminLayout>
      <PageHeading title="Classes">
        <BackHeader to="/admin/classes" title="View Classes" />
      </PageHeading>
      <ClassView key={detail.id} detail={detail} />
    </AdminLayout>
  )
}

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
import SubscriptionOverview from '@/components/admin/SubscriptionOverview.jsx'
import SummaryCard, { SummaryDivider, SummaryRow, SummaryStatus } from '@/components/admin/SummaryCard.jsx'
import { classDetail, classes, findById } from '@/data/admin.js'

export default function ClassDetail() {
  const { classId } = useParams()
  const subject = findById(classes, classId)
  const [sessions, setSessions] = useState(classDetail.sessions)
  const [toDelete, setToDelete] = useState(null)

  const columns = [
    { header: 'No', render: (_row, i) => i + 1 },
    { header: 'Group Class', key: 'group' },
    { header: 'Form', key: 'form' },
    { header: 'Latest Topic', key: 'topic' },
    { header: 'Date', key: 'date' },
    { header: 'Time', key: 'time' },
    { header: 'Status', key: 'status' },
    {
      header: 'Action',
      render: (row) => (
        <RowActions>
          <IconAction icon="pencil" label="Edit" to={`/admin/classes/${subject.id}/edit`} />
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
    <AdminLayout>
      <PageHeading title="Classes">
        <BackHeader to="/admin/classes" title="View Classes" />
      </PageHeading>
      <div className="space-y-10">
        <SummaryCard>
          <SummaryRow icon="user-black" label="Tutor Name">
            {classDetail.tutor}
          </SummaryRow>
          <SummaryRow label="Subject">{subject.subject}</SummaryRow>
          <SummaryDivider />
          <SummaryStatus status={classDetail.status} />
        </SummaryCard>

        <SubscriptionOverview info={classDetail.subscriptionInfo} subjects={classDetail.subjectsCovered} />

        <div className="space-y-5">
          <SectionHeading title="Classes Lists" titleClassName="text-gray-100 font-[600]" />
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
    </AdminLayout>
  )
}

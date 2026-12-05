import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import BackHeader from '@/components/admin/BackHeader.jsx'
import ConfirmModal from '@/components/admin/ConfirmModal.jsx'
import DataTable from '@/components/admin/DataTable.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import SubscriptionOverview from '@/components/admin/SubscriptionOverview.jsx'
import SummaryCard, { SummaryDivider, SummaryRow, SummaryStatus } from '@/components/admin/SummaryCard.jsx'
import { subscriptionDetail } from '@/data/admin.js'

const ACTIONS = {
  renew: {
    title: 'Renew subscription',
    message: 'Renew this subscription for another billing cycle?',
    confirmLabel: 'Renew',
  },
  refund: {
    title: 'Apply refund',
    message: 'Refund the latest payment of this subscription?',
    confirmLabel: 'Apply Refund',
  },
  cancel: {
    title: 'Cancel subscription',
    message: 'Cancel this subscription? The student will lose access at the end of the cycle.',
    confirmLabel: 'Cancel Subscription',
    danger: true,
  },
}

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Date', key: 'date' },
  { header: 'Amount', key: 'amount' },
  { header: 'Payment Method', key: 'method' },
  { header: 'Status', render: (row) => <StatusText status={row.status} /> },
]

const actionButton = 'font-semibold rounded-full py-3 text-center w-full'

export default function SubscriptionDetail() {
  const detail = subscriptionDetail
  const [status, setStatus] = useState(detail.status)
  const [pending, setPending] = useState(null)
  const action = pending ? ACTIONS[pending] : null

  const confirm = () => {
    if (pending === 'cancel') setStatus('Cancelled')
    if (pending === 'renew') setStatus('Active')
    setPending(null)
  }

  return (
    <AdminLayout>
      <PageHeading title="Subscription">
        <BackHeader to="/admin/subscriptions" title="View Subscription" />
      </PageHeading>
      <div className="space-y-10">
        <SummaryCard>
          <SummaryRow icon="student-black" label="Student Name">
            {detail.student}
          </SummaryRow>
          <SummaryRow icon="user-black" label="Parent Name">
            {detail.parent}
          </SummaryRow>
          <SummaryDivider />
          <SummaryStatus status={status} />
          <SummaryDivider />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <button type="button" onClick={() => setPending('renew')} className={`bg-white hover:bg-gray-200 text-black ${actionButton}`}>
              Renew Subscription
            </button>
            <button type="button" onClick={() => setPending('refund')} className={`bg-white hover:bg-gray-200 text-black ${actionButton}`}>
              Apply Refund
            </button>
            <button type="button" onClick={() => setPending('cancel')} className="rounded-full py-3 border border-white text-white hover:bg-white/10 text-center w-full">
              Cancel Subscription
            </button>
          </div>
        </SummaryCard>

        <SubscriptionOverview info={detail.info} subjects={detail.subjectsCovered} />

        <div className="space-y-5">
          <div>
            <h6 className="text-gray-100 font-[600]">Payment History</h6>
          </div>
          <DataTable columns={COLUMNS} rows={detail.payments} />
        </div>
      </div>

      <ConfirmModal
        open={Boolean(action)}
        title={action?.title}
        message={action?.message}
        confirmLabel={action?.confirmLabel}
        danger={action?.danger}
        onConfirm={confirm}
        onClose={() => setPending(null)}
      />
    </AdminLayout>
  )
}

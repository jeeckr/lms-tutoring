import { useState } from 'react'
import { useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import BackHeader from '@/components/admin/BackHeader.jsx'
import ConfirmModal from '@/components/admin/ConfirmModal.jsx'
import DataTable from '@/components/admin/DataTable.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import SubscriptionOverview from '@/components/admin/SubscriptionOverview.jsx'
import SummaryCard, { SummaryDivider, SummaryRow, SummaryStatus } from '@/components/admin/SummaryCard.jsx'
import { getSubscriptionDetail } from '@/data/admin.js'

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

const filled = 'font-semibold rounded-full py-3 text-center w-full cursor-pointer bg-white hover:bg-gray-200 text-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white'
const outlined = 'font-semibold rounded-full py-3 text-center w-full cursor-pointer border border-white text-white hover:bg-white/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent'

function SubscriptionView({ detail }) {
  const [status, setStatus] = useState(detail.status)
  const [payments, setPayments] = useState(detail.payments)
  const [pending, setPending] = useState(null)
  const action = pending ? ACTIONS[pending] : null
  const cancelled = status === 'Cancelled'
  const canRefund = payments.some((p) => p.status === 'Paid')

  const confirm = () => {
    if (pending === 'cancel') setStatus('Cancelled')
    if (pending === 'renew') setStatus('Active')
    if (pending === 'refund') {
      const index = payments.map((p) => p.status).lastIndexOf('Paid')
      setPayments((prev) => prev.map((p, i) => (i === index ? { ...p, status: 'Refunded' } : p)))
      setStatus('Refunded')
    }
    setPending(null)
  }

  return (
    <>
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
            <button type="button" onClick={() => setPending('renew')} className={filled}>
              Renew Subscription
            </button>
            <button type="button" onClick={() => setPending('refund')} disabled={!canRefund} className={filled}>
              Apply Refund
            </button>
            <button type="button" onClick={() => setPending('cancel')} disabled={cancelled} className={outlined}>
              Cancel Subscription
            </button>
          </div>
        </SummaryCard>

        <SubscriptionOverview info={detail.info} subjects={detail.subjects} />

        <div className="space-y-5">
          <div>
            <h6 className="text-gray-100 font-[600]">Payment History</h6>
          </div>
          <DataTable columns={COLUMNS} rows={payments} />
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
    </>
  )
}

export default function SubscriptionDetail() {
  const { subscriptionId } = useParams()
  const detail = getSubscriptionDetail(subscriptionId)

  return (
    <AdminLayout>
      <PageHeading title="Subscription">
        <BackHeader to="/admin/subscriptions" title="View Subscription" />
      </PageHeading>
      <SubscriptionView key={detail.id} detail={detail} />
    </AdminLayout>
  )
}

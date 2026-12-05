import { useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import EntityForm from '@/components/admin/EntityForm.jsx'
import { findById, subscriptionPlanOptions, subscriptionStartIso, subscriptions } from '@/data/admin.js'

const FIELDS = [
  { name: 'student', label: 'Student Name' },
  { name: 'plan', label: 'Subscription Plan', type: 'select', options: subscriptionPlanOptions },
  { name: 'startDate', label: 'Start Date', type: 'date', half: true },
  { name: 'amount', label: 'Amount' },
]

// Add / edit subscription (mode = "add" | "edit").
export default function SubscriptionForm({ mode }) {
  const { subscriptionId } = useParams()
  const isEdit = mode === 'edit'
  const current = isEdit ? findById(subscriptions, subscriptionId) : null

  const initialValues = {
    student: current?.student ?? '',
    plan: current?.plan ?? subscriptionPlanOptions[0],
    startDate: current ? subscriptionStartIso(current.id) : '',
    amount: current?.amount ?? '',
  }

  return (
    <AdminLayout>
      <EntityForm
        key={subscriptionId ?? 'new'}
        heading="Subscription"
        title={isEdit ? 'Edit Subscription' : 'Add Subscription'}
        backTo="/admin/subscriptions"
        fields={FIELDS}
        initialValues={initialValues}
        submitLabel={isEdit ? 'Update Subscription' : 'Add Subscription'}
      />
    </AdminLayout>
  )
}

import { useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import BackHeader from '@/components/admin/BackHeader.jsx'
import DataTable from '@/components/admin/DataTable.jsx'
import GroupLabel from '@/components/admin/GroupLabel.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import ProfileCard, { ProfileField, ProfileSection } from '@/components/admin/ProfileCard.jsx'
import SectionHeading from '@/components/admin/SectionHeading.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { getChildDetail } from '@/data/admin.js'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Subject', key: 'subject' },
  { header: 'Class Group', render: (row) => <GroupLabel group={row.group} form={row.form} /> },
  { header: 'Tutor Name', key: 'tutor' },
  { header: 'Start Date Subscription', key: 'start' },
  { header: 'End Date Subscription', key: 'end' },
  { header: 'Amount', key: 'amount' },
  { header: 'Payment Date', key: 'paidOn' },
  { header: 'Payment Status', render: (row) => <StatusText status={row.status} /> },
  { header: 'Payment Method', key: 'method' },
]

export default function ParentChildDetail() {
  const { parentId, childId } = useParams()
  const child = getChildDetail(childId)

  return (
    <AdminLayout>
      <PageHeading title="User Management">
        <BackHeader to={`/admin/users/parents/${parentId}`} title="View Children Details" />
      </PageHeading>
      <div className="space-y-10">
        <ProfileCard title="Children Details">
          <ProfileSection icon="student-black">
            <ProfileField label="Student Name" wide>
              {child.name}
            </ProfileField>
            <ProfileField label="Email">{child.email}</ProfileField>
            <ProfileField label="Status Account">
              <StatusText status={child.status} />
            </ProfileField>
          </ProfileSection>
        </ProfileCard>

        <div className="space-y-5">
          <SectionHeading title="Subscription Payment History" subtitle={`${child.payments.length} subjects`} />
          <DataTable columns={COLUMNS} rows={child.payments} />
        </div>
      </div>
    </AdminLayout>
  )
}

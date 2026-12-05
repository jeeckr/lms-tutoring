import { useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import BackHeader from '@/components/admin/BackHeader.jsx'
import DataTable from '@/components/admin/DataTable.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import ProfileCard, { ProfileField, ProfileSection } from '@/components/admin/ProfileCard.jsx'
import SectionHeading from '@/components/admin/SectionHeading.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { tutorReplayDetail } from '@/data/admin.js'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Topic', key: 'topic' },
  { header: 'Date Assign', key: 'date' },
  { header: 'Replay Status', render: (row) => <StatusText status={row.status} tone={row.status === 'Pending' ? 'amber' : undefined} /> },
  { header: 'Pending Day', key: 'pendingDays' },
  { header: 'Absent Student (80)', key: 'absent' },
]

export default function TutorReplayDetail() {
  const { tutorId } = useParams()
  const detail = tutorReplayDetail

  return (
    <AdminLayout>
      <PageHeading title="User Management">
        <BackHeader to={`/admin/users/tutors/${tutorId}`} title="View Replay Details" />
      </PageHeading>
      <div className="space-y-10">
        <ProfileCard title="Tutor Details">
          <ProfileSection icon="user-black">
            <ProfileField label="Tutor Name" wide>
              {detail.tutor}
            </ProfileField>
            <ProfileField label="Email">{detail.email}</ProfileField>
            <ProfileField label="Status Account">
              <StatusText status={detail.status} />
            </ProfileField>
          </ProfileSection>
        </ProfileCard>

        <div className="space-y-5">
          <SectionHeading
            title="Study Materials"
            subtitle={detail.subject}
            aside={
              <div className="flex flex-col items-end text-sm">
                <h6 className="text-[#4E4B4B]">
                  {detail.form} &nbsp;<span className="text-gray-100">{detail.group}</span>
                </h6>
                <p>{detail.classStatus}</p>
              </div>
            }
          />
          <DataTable columns={COLUMNS} rows={detail.topics} />
        </div>
      </div>
    </AdminLayout>
  )
}

import { useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import BackHeader from '@/components/admin/BackHeader.jsx'
import DataTable from '@/components/admin/DataTable.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import ProfileCard, { ProfileField, ProfileSection } from '@/components/admin/ProfileCard.jsx'
import SectionHeading from '@/components/admin/SectionHeading.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { getReplayDetail } from '@/data/admin.js'

export default function TutorReplayDetail() {
  const { groupId } = useParams()
  const detail = getReplayDetail(groupId)

  const columns = [
    { header: 'No', render: (_row, i) => i + 1 },
    { header: 'Topic', key: 'topic' },
    { header: 'Date Assign', key: 'date' },
    { header: 'Replay Status', key: 'status', render: (row) => <StatusText status={row.status} /> },
    { header: 'Pending Day', key: 'pendingDays' },
    { header: `Absent Student (${detail.students})`, key: 'absent' },
  ]

  return (
    <AdminLayout>
      <PageHeading title="User Management">
        <BackHeader to={`/admin/users/tutors/${detail.tutor.id}`} title="View Replay Details" />
      </PageHeading>
      <div className="space-y-10">
        <ProfileCard title="Tutor Details">
          <ProfileSection image={detail.tutor.photo}>
            <ProfileField label="Tutor Name" wide>
              {detail.tutor.name}
            </ProfileField>
            <ProfileField label="Email">{detail.tutor.email}</ProfileField>
            <ProfileField label="Status Account">
              <StatusText status={detail.tutor.status} />
            </ProfileField>
          </ProfileSection>
        </ProfileCard>

        <div className="space-y-5">
          <SectionHeading
            title="Study Materials"
            subtitle={detail.subject}
            aside={
              <div className="flex flex-col items-end text-sm">
                <h6 className="text-[#8a8a8a]">
                  {detail.form} &nbsp;<span className="text-gray-100">{detail.group}</span>
                </h6>
                <p>
                  <StatusText status={detail.classStatus} />
                </p>
              </div>
            }
          />
          <DataTable columns={columns} rows={detail.topics} />
        </div>
      </div>
    </AdminLayout>
  )
}

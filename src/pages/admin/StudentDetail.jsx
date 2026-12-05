import { useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import BackHeader from '@/components/admin/BackHeader.jsx'
import DataTable from '@/components/admin/DataTable.jsx'
import GroupLabel from '@/components/admin/GroupLabel.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import PasswordField from '@/components/admin/PasswordField.jsx'
import ProfileCard, { ProfileField, ProfileSection, ProfileStatus } from '@/components/admin/ProfileCard.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import SectionHeading from '@/components/admin/SectionHeading.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { studentDetail } from '@/data/admin.js'

export default function StudentDetail() {
  const { studentId } = useParams()
  const { parent, subjects } = studentDetail

  const columns = [
    { header: 'No', render: (_row, i) => i + 1 },
    { header: 'Subject', key: 'subject' },
    { header: 'Class Group', render: (row) => <GroupLabel group={row.group} form={row.form} /> },
    { header: 'Tutor Name', key: 'tutor' },
    { header: 'Current Plan', key: 'plan' },
    { header: 'Start Date & End Date', key: 'period' },
    {
      header: 'Payment',
      render: (row) => (
        <>
          <StatusText status={row.payment} />
          <p className="text-[#4E4B4B]">{row.method}</p>
        </>
      ),
    },
    {
      header: 'Participation Logs',
      render: (row) => (
        <>
          <span className="text-[#4E4B4B]">
            Attendance: <span className="text-gray-100">{row.attendance}</span>
          </span>{' '}
          <span className="text-[#4E4B4B]">
            Replay: <span className="text-gray-100">{row.replay}</span>
          </span>
        </>
      ),
    },
    {
      header: 'Performance',
      render: (row) => (
        <span className="text-[#4E4B4B]">
          Quizzes: <span className="text-gray-100">{row.quizzes}</span>
        </span>
      ),
    },
    { header: 'Status', render: (row) => (row.status === '-' ? '-' : <StatusText status={row.status} />) },
    {
      header: 'Action',
      render: (row) => (
        <RowActions>
          <IconAction icon="eye" label="View" to={`/admin/users/students/${studentId}/subjects/${row.id}`} />
        </RowActions>
      ),
    },
  ]

  return (
    <AdminLayout>
      <PageHeading title="User Management">
        <BackHeader to="/admin/users/students" title="View Student Details" />
      </PageHeading>
      <div className="space-y-10">
        <ProfileCard title="Student Details">
          <ProfileSection icon="student-black">
            <ProfileField label="Student Name" wide>
              {studentDetail.name}
            </ProfileField>
            <ProfileField label="Email">{studentDetail.email}</ProfileField>
            <PasswordField masked={studentDetail.password} revealed={studentDetail.revealedPassword} />
          </ProfileSection>
          <ProfileSection icon="user-black" label="Parent Details" footer={<ProfileStatus status={studentDetail.status} />}>
            <ProfileField label="Parent Name" wide>
              {parent.name}
            </ProfileField>
            <ProfileField
              label="Email"
              wide
              action={<IconAction icon="eye" ariaLabel="View parent" to={`/admin/users/parents/${parent.id}`} />}
            >
              {parent.email}
            </ProfileField>
          </ProfileSection>
        </ProfileCard>

        <div className="space-y-5">
          <SectionHeading title="Subjects Enrolled" subtitle={`${subjects.length} Subjects`} />
          <DataTable columns={columns} rows={subjects} />
        </div>
      </div>
    </AdminLayout>
  )
}

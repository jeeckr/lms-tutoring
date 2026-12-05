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
import { getStudentDetail } from '@/data/admin.js'

export default function StudentDetail() {
  const { studentId } = useParams()
  const student = getStudentDetail(studentId)
  const { parent, subjects } = student

  const columns = [
    { header: 'No', render: (_row, i) => i + 1 },
    { header: 'Subject', key: 'subject' },
    { header: 'Class Group', render: (row) => <GroupLabel group={row.group} form={row.form} /> },
    { header: 'Tutor Name', key: 'tutor' },
    { header: 'Current Plan', key: 'plan' },
    {
      header: 'Start Date & End Date',
      key: 'period',
      render: (row) => row.period.split(' - ').map((part, i) => <p key={i} className="whitespace-nowrap">{part}</p>),
    },
    {
      header: 'Payment',
      render: (row) => (
        <>
          <StatusText status={row.payment} />
          <p className="text-[#8a8a8a]">{row.method}</p>
        </>
      ),
    },
    {
      header: 'Participation Logs',
      render: (row) => (
        <>
          <span className="text-[#8a8a8a]">
            Attendance: <span className="text-gray-100">{row.attendance}</span>
          </span>{' '}
          <span className="text-[#8a8a8a]">
            Replay: <span className="text-gray-100">{row.replay}</span>
          </span>
        </>
      ),
    },
    {
      header: 'Performance',
      render: (row) => (
        <span className="text-[#8a8a8a]">
          Quizzes: <span className="text-gray-100">{row.quizzes}</span>
        </span>
      ),
    },
    { header: 'Status', render: (row) => <StatusText status={row.status} /> },
    {
      header: 'Action',
      render: (row) => (
        <RowActions>
          <IconAction icon="eye" label="View" to={`/admin/users/students/${student.id}/subjects/${row.id}`} />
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
              {student.name}
            </ProfileField>
            <ProfileField label="Email">{student.email}</ProfileField>
            <PasswordField key={student.id} masked={student.password} revealed={student.revealedPassword} />
          </ProfileSection>
          <ProfileSection icon="user-black" label="Parent Details" footer={<ProfileStatus status={student.status} />}>
            <ProfileField label="Parent Name" wide>
              {parent?.name ?? '-'}
            </ProfileField>
            <ProfileField
              label="Email"
              wide
              action={parent && <IconAction icon="eye" ariaLabel="View parent" to={`/admin/users/parents/${parent.id}`} />}
            >
              {parent?.email ?? student.parentEmail}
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

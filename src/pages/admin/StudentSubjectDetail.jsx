import { useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import BackHeader from '@/components/admin/BackHeader.jsx'
import DataTable from '@/components/admin/DataTable.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import PasswordField from '@/components/admin/PasswordField.jsx'
import ProfileCard, { ProfileField, ProfileSection } from '@/components/admin/ProfileCard.jsx'
import SectionHeading from '@/components/admin/SectionHeading.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { getStudentSubject } from '@/data/admin.js'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Class Date', key: 'date' },
  { header: 'Topic', key: 'topic' },
  { header: 'Attendance', render: (row) => <StatusText status={row.attendance} /> },
  { header: 'Quiz Scores', key: 'quiz' },
  { header: 'Replay Views', key: 'replay' },
]

export default function StudentSubjectDetail() {
  const { studentId, subjectId } = useParams()
  const { student, subject, logs } = getStudentSubject(studentId, subjectId)

  const summary = [
    ['Status', <StatusText key="status" status={subject.status} />],
    ['Subscription Plan', subject.plan],
    ['Date', subject.period],
    ['Payment Status', <StatusText key="payment" status={subject.payment} />],
  ]

  return (
    <AdminLayout>
      <PageHeading title="User Management">
        <BackHeader to={`/admin/users/students/${student.id}`} title="View Subjects Enrolled" />
      </PageHeading>
      <div className="space-y-10">
        <ProfileCard title="Student Details">
          <ProfileSection
            icon="student-black"
            footer={
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                {summary.map(([label, value]) => (
                  <p key={label} className="text-gray-200 mb-0">
                    {label}: <span className="text-gray-100">{value}</span>
                  </p>
                ))}
              </div>
            }
          >
            <ProfileField label="Student Name" wide>
              {student.name}
            </ProfileField>
            <ProfileField label="Email">{student.email}</ProfileField>
            <PasswordField key={student.id} masked={student.password} revealed={student.revealedPassword} />
          </ProfileSection>
        </ProfileCard>

        <div className="space-y-5">
          <SectionHeading
            title={subject.subject}
            subtitle={`${subject.group} | ${subject.form}`}
            aside={<h6 className="text-right">{subject.tutor}</h6>}
          />
          <DataTable columns={COLUMNS} rows={logs} />
        </div>
      </div>
    </AdminLayout>
  )
}

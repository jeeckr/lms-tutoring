import { useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import BackHeader from '@/components/admin/BackHeader.jsx'
import DataTable from '@/components/admin/DataTable.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import PasswordField from '@/components/admin/PasswordField.jsx'
import ProfileCard, { ProfileField, ProfileSection } from '@/components/admin/ProfileCard.jsx'
import SectionHeading from '@/components/admin/SectionHeading.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import { findById, studentDetail, studentSubjectLogs } from '@/data/admin.js'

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
  const subject = findById(studentDetail.subjects, subjectId)

  const summary = [
    ['Status', <StatusText key="status" status={subject.status === '-' ? 'Suspend' : subject.status} />],
    ['Subscription Plan', subject.plan],
    ['Date', subject.period],
    ['Payment Status', subject.payment],
  ]

  return (
    <AdminLayout>
      <PageHeading title="User Management">
        <BackHeader to={`/admin/users/students/${studentId}`} title="View Subjects Enrolled" />
      </PageHeading>
      <div className="space-y-10">
        <ProfileCard title="Student Details">
          <ProfileSection
            icon="student-black"
            footer={
              <div className="flex items-center justify-between gap-3">
                {summary.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between">
                    <p className="text-gray-200 mb-0">
                      {label}: <span className="text-gray-100">{value}</span>
                    </p>
                  </div>
                ))}
              </div>
            }
          >
            <ProfileField label="Student Name" wide>
              {studentDetail.name}
            </ProfileField>
            <ProfileField label="Email">{studentDetail.email}</ProfileField>
            <PasswordField masked={studentDetail.password} revealed={studentDetail.revealedPassword} />
          </ProfileSection>
        </ProfileCard>

        <div className="space-y-5">
          <SectionHeading
            title={subject.subject}
            subtitle={`${subject.group} | ${subject.form}`}
            aside={
              <div>
                <h6>{subject.tutor}</h6>
              </div>
            }
          />
          <DataTable columns={COLUMNS} rows={studentSubjectLogs} />
        </div>
      </div>
    </AdminLayout>
  )
}

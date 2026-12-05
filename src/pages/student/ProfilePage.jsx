import StudentShell from '@/components/student/StudentShell.jsx'
import ProfileForm from '@/components/student/profile/ProfileForm.jsx'
import EnrolledSubjectsSection from '@/components/student/profile/EnrolledSubjectsSection.jsx'
import NewSubjectsSection from '@/components/student/profile/NewSubjectsSection.jsx'

export default function ProfilePage() {
  return (
    <StudentShell title="My Profile">
      <ProfileForm />
      <EnrolledSubjectsSection />
      <NewSubjectsSection />
    </StudentShell>
  )
}

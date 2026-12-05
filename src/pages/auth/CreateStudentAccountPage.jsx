import AuthLayout from '@/components/auth/AuthLayout.jsx'
import CreateProfileForm from '@/components/auth/CreateProfileForm.jsx'
import AvatarPicker from '@/components/auth/AvatarPicker.jsx'

export default function CreateStudentAccountPage() {
  return (
    <AuthLayout>
      <CreateProfileForm
        title="Create student account"
        nameLabel="Student Name"
        nextTo="/student-account-success"
        avatar={<AvatarPicker />}
      />
    </AuthLayout>
  )
}

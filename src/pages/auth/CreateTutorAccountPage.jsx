import AuthLayout from '@/components/auth/AuthLayout.jsx'
import CreateProfileForm from '@/components/auth/CreateProfileForm.jsx'

export default function CreateTutorAccountPage() {
  return (
    <AuthLayout>
      <CreateProfileForm title="Create tutor account" nameLabel="Tutor Name" nextTo="/tutor-account-success" />
    </AuthLayout>
  )
}

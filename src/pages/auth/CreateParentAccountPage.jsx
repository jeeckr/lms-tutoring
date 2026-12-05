import AuthLayout from '@/components/auth/AuthLayout.jsx'
import CreateProfileForm from '@/components/auth/CreateProfileForm.jsx'

export default function CreateParentAccountPage() {
  return (
    <AuthLayout>
      <CreateProfileForm title="Create parent account" nameLabel="Parent Name" nextTo="/parent-account-success" />
    </AuthLayout>
  )
}

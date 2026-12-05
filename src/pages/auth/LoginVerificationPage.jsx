import AuthLayout from '@/components/auth/AuthLayout.jsx'
import VerifyCodeForm from '@/components/auth/VerifyCodeForm.jsx'

export default function LoginVerificationPage() {
  return (
    <AuthLayout>
      <VerifyCodeForm nextTo="/account-type" />
    </AuthLayout>
  )
}

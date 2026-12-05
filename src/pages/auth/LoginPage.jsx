import AuthLayout from '@/components/auth/AuthLayout.jsx'
import AuthCard from '@/components/auth/AuthCard.jsx'
import ProviderButtons from '@/components/auth/ProviderButtons.jsx'

export default function LoginPage() {
  return (
    <AuthLayout>
      <AuthCard>
        <h1 className="text-xl md:text-3xl">Log into account</h1>
        <p className="text-sm md:text-base">Welcome back!</p>
        <p className="text-sm md:text-base">Let's continue learning</p>
        <ProviderButtons emailTo="/login/email" bottom={{ text: "Don't have an account?", link: 'Sign Up', to: '/create-account' }} />
      </AuthCard>
    </AuthLayout>
  )
}

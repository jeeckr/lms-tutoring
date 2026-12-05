import AuthLayout from '@/components/auth/AuthLayout.jsx'
import AuthCard from '@/components/auth/AuthCard.jsx'
import ProviderButtons from '@/components/auth/ProviderButtons.jsx'

export default function CreateAccountPage() {
  return (
    <AuthLayout>
      <AuthCard>
        <h1 className="text-xl md:text-3xl">Let's get started!</h1>
        <p className="text-sm md:text-base">Begin with creating new free account. This helps you keep your learning way easier.</p>
        <ProviderButtons emailTo="/sign-up" bottom={{ text: 'Already have an account?', link: 'Login', to: '/login' }} />
      </AuthCard>
    </AuthLayout>
  )
}

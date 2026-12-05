import AuthLayout from '@/components/auth/AuthLayout.jsx'
import WelcomeCard from '@/components/auth/WelcomeCard.jsx'
import { parentWelcomeFeatures } from '@/data/auth.js'

export default function ParentAccountSuccessPage() {
  return (
    <AuthLayout>
      <WelcomeCard
        image="/assets/images/parent-account-success.svg"
        title="Welcome, parent!"
        subtitle="Join NovaLearn+, the friendliest online tutoring community"
        features={parentWelcomeFeatures}
        to="/home"
      />
    </AuthLayout>
  )
}

import AuthLayout from '@/components/auth/AuthLayout.jsx'
import WelcomeCard from '@/components/auth/WelcomeCard.jsx'
import { tutorWelcomeFeatures } from '@/data/auth.js'

export default function TutorAccountSuccessPage() {
  return (
    <AuthLayout>
      <WelcomeCard
        image="/assets/images/parent-account-success.svg"
        title="Welcome, tutor!"
        subtitle="Join NovaLearn+, the friendliest online tutoring community"
        features={tutorWelcomeFeatures}
        to="/home"
      />
    </AuthLayout>
  )
}

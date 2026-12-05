import AuthLayout from '@/components/auth/AuthLayout.jsx'
import AuthCard from '@/components/auth/AuthCard.jsx'
import AuthButton from '@/components/auth/AuthButton.jsx'

export default function PasswordSuccessPage() {
  return (
    <AuthLayout>
      <AuthCard>
        <div className="flex justify-center mb-4 mt-4">
          <img src="/assets/images/success-reset-password.svg" alt="" className="h-20" />
        </div>
        <h1 className="text-xl md:text-3xl">Your password has been changed successfully</h1>
        <p className="text-sm md:text-base py-2">Only one click to explore online education.</p>
        <div className="w-full space-y-3 py-3 pt-5">
          <AuthButton to="/login">Login Now</AuthButton>
        </div>
      </AuthCard>
    </AuthLayout>
  )
}

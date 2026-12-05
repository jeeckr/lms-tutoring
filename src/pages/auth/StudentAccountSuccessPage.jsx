import { useLocation } from 'react-router-dom'
import AuthLayout from '@/components/auth/AuthLayout.jsx'
import AuthCard from '@/components/auth/AuthCard.jsx'
import AuthButton from '@/components/auth/AuthButton.jsx'
import { demoStudent } from '@/data/auth.js'

export default function StudentAccountSuccessPage() {
  const { state } = useLocation()
  return (
    <AuthLayout>
      <AuthCard>
        <div className="flex justify-center py-5">
          <div className="w-20 h-20 flex justify-center items-center bg-black rounded-full ring-8 ring-zinc-300">
            <img src="/assets/icons/user-profile.svg" alt="" className="w-9" />
          </div>
        </div>
        <h1 className="text-xl md:text-3xl">Welcome, {state?.name || demoStudent.name}</h1>
        <p className="text-sm md:text-base py-2">{demoStudent.grade}</p>
        <div className="w-full space-y-3 py-3 pt-5">
          <AuthButton to="/student/dashboard">Continue</AuthButton>
        </div>
      </AuthCard>
    </AuthLayout>
  )
}

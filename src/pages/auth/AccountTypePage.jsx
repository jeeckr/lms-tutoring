import { Link } from 'react-router-dom'
import AuthLayout from '@/components/auth/AuthLayout.jsx'
import AuthCard from '@/components/auth/AuthCard.jsx'
import AccountTypeCard from '@/components/auth/AccountTypeCard.jsx'
import { accountTypes } from '@/data/auth.js'

export default function AccountTypePage() {
  return (
    <AuthLayout>
      <AuthCard size="max-w-3xl">
        <h1 className="text-xl md:text-3xl">Choose account type</h1>
        <p className="text-sm md:text-base text-zinc-500">We will personalise your experience based on this account type</p>
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-5 pt-10">
          {accountTypes.map((type) => (
            <AccountTypeCard key={type.key} label={type.label} description={type.description} to={type.to} />
          ))}
        </div>
        <p className="text-sm md:text-base pt-5">
          Already have an account? <Link to="/login" className="underline hover:text-zinc-500">Login</Link>
        </p>
      </AuthCard>
    </AuthLayout>
  )
}

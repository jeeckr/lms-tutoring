import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import AuthCard from './AuthCard.jsx'
import AuthButton from './AuthButton.jsx'
import OtpInput from './OtpInput.jsx'
import { maskEmail } from './validators.js'
import { OTP_LENGTH, RESEND_SECONDS } from '@/data/auth.js'

const pad = (n) => String(n).padStart(2, '0')

// One-time-code step used after sign up and after login. Any complete code is accepted (no backend).
export default function VerifyCodeForm({ nextTo }) {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [seconds, setSeconds] = useState(RESEND_SECONDS)

  useEffect(() => {
    if (seconds <= 0) return undefined
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (code.length < OTP_LENGTH) {
      setError('Enter the 6-digit verification code')
      return
    }
    navigate(nextTo, { state })
  }

  const resend = (e) => {
    e.preventDefault()
    if (seconds > 0) return
    setCode('')
    setError('')
    setSeconds(RESEND_SECONDS)
  }

  return (
    <AuthCard as="form" onSubmit={handleSubmit} noValidate>
      <h1 className="text-xl md:text-3xl">Verify your email address</h1>
      <p className="font-bold pt-3">
        We’ve sent a verification code to {maskEmail(state?.email)}. Please enter this code to continue.
      </p>
      <p className="text-zinc-500">
        Haven't received the email? Check your spam folder to make sure it didn't end up there, or resend the verification code.
      </p>
      <div className="w-full space-y-3 py-3 pt-5">
        <OtpInput value={code} onChange={(v) => { setCode(v); setError('') }} length={OTP_LENGTH} />
        {error && <p className="text-xs text-red-100">{error}</p>}
        <div className="w-full flex justify-center items-center py-2">
          <span>00</span>
          <span>:</span>
          <span>{pad(seconds)}</span>
        </div>
        <AuthButton>Verify</AuthButton>
        <p className="text-sm md:text-base">
          Didn’t receive code?{' '}
          <a
            href="#"
            onClick={resend}
            aria-disabled={seconds > 0}
            className={`underline ${seconds > 0 ? 'text-zinc-400 pointer-events-none' : 'hover:text-zinc-500'}`}
          >
            Resend code
          </a>
        </p>
      </div>
    </AuthCard>
  )
}

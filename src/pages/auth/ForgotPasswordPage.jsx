import { useNavigate } from 'react-router-dom'
import AuthLayout from '@/components/auth/AuthLayout.jsx'
import AuthCard from '@/components/auth/AuthCard.jsx'
import AuthButton from '@/components/auth/AuthButton.jsx'
import TextField from '@/components/auth/TextField.jsx'
import useForm from '@/components/auth/useForm.js'
import { validateEmail } from '@/components/auth/validators.js'

export default function ForgotPasswordPage() {
  const navigate = useNavigate()
  const { values, errors, setValue, check } = useForm({ email: '' }, (v) => ({ email: validateEmail(v.email) }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (check()) navigate('/reset-password')
  }

  return (
    <AuthLayout tall>
      <AuthCard size="max-w-md" className="shadow-2xl px-6 py-10 md:p-12 md:py-20">
        <h1 className="text-2xl md:text-3xl">Forgot Password?</h1>
        <div className="flex justify-center my-5">
          <img src="/assets/images/reset-password-vector.svg" alt="" className="h-14" />
        </div>
        <p className="text-sm md:text-base text-gray-600 mt-2">
          Enter your registered email. We will email you a link to reset your password.
        </p>
        <form onSubmit={handleSubmit} noValidate className="w-full pt-6 space-y-3">
          <TextField label="Email" type="email" value={values.email} onChange={setValue('email')} error={errors.email} autoComplete="email" />
          <AuthButton>Send Reset Link</AuthButton>
        </form>
      </AuthCard>
    </AuthLayout>
  )
}

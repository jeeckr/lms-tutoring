import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '@/components/auth/AuthLayout.jsx'
import AuthCard from '@/components/auth/AuthCard.jsx'
import AuthButton from '@/components/auth/AuthButton.jsx'
import TextField from '@/components/auth/TextField.jsx'
import useForm from '@/components/auth/useForm.js'
import { validateConfirm, validateEmail, validatePassword } from '@/components/auth/validators.js'

const validate = (v) => ({
  email: validateEmail(v.email),
  password: validatePassword(v.password),
  confirm: validateConfirm(v.confirm, v.password),
})

export default function SignUpPage() {
  const navigate = useNavigate()
  const { values, errors, setValue, check } = useForm({ email: '', password: '', confirm: '' }, validate)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (check()) navigate('/verify-email', { state: { email: values.email } })
  }

  return (
    <AuthLayout>
      <AuthCard as="form" onSubmit={handleSubmit} noValidate>
        <h1 className="text-xl md:text-3xl">Create an Account</h1>
        <div className="w-full space-y-3 py-3 pt-5">
          <TextField label="Email" type="email" value={values.email} onChange={setValue('email')} error={errors.email} autoComplete="email" />
          <TextField label="Password" type="password" value={values.password} onChange={setValue('password')} error={errors.password} autoComplete="new-password" />
          <TextField label="Confirm Password" type="password" value={values.confirm} onChange={setValue('confirm')} error={errors.confirm} autoComplete="new-password" />
          <AuthButton>Continue</AuthButton>
          <p className="text-sm md:text-base">
            Already have an account? <Link to="/login" className="underline hover:text-zinc-500">Login</Link>
          </p>
        </div>
      </AuthCard>
    </AuthLayout>
  )
}

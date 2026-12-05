import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '@/components/auth/AuthLayout.jsx'
import AuthCard from '@/components/auth/AuthCard.jsx'
import AuthButton from '@/components/auth/AuthButton.jsx'
import TextField from '@/components/auth/TextField.jsx'
import useForm from '@/components/auth/useForm.js'
import { required, validateEmail } from '@/components/auth/validators.js'

const validate = (v) => ({
  email: validateEmail(v.email),
  password: required(v.password, 'Password is required'),
})

export default function LoginEmailPage() {
  const navigate = useNavigate()
  const { values, errors, setValue, check } = useForm({ email: '', password: '' }, validate)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (check()) navigate('/login/verify', { state: { email: values.email } })
  }

  return (
    <AuthLayout>
      <AuthCard as="form" onSubmit={handleSubmit} noValidate>
        <h1 className="text-xl md:text-3xl">Log into account</h1>
        <div className="w-full space-y-3 py-3 pt-5">
          <TextField label="Email" type="email" value={values.email} onChange={setValue('email')} error={errors.email} autoComplete="email" />
          <TextField label="Password" type="password" value={values.password} onChange={setValue('password')} error={errors.password} autoComplete="current-password" />
          <div className="pt-5">
            <AuthButton>Login</AuthButton>
          </div>
          <p className="text-sm md:text-base">
            <Link to="/forgot-password" className="underline hover:text-zinc-500">Forgot Password?</Link>
          </p>
        </div>
      </AuthCard>
    </AuthLayout>
  )
}

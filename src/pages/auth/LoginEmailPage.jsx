import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '@/components/auth/AuthLayout.jsx'
import AuthCard from '@/components/auth/AuthCard.jsx'
import AuthButton from '@/components/auth/AuthButton.jsx'
import TextField from '@/components/auth/TextField.jsx'
import DemoAccounts from '@/components/auth/DemoAccounts.jsx'
import useForm from '@/components/auth/useForm.js'
import { required, validateEmail } from '@/components/auth/validators.js'
import { demoAccounts } from '@/data/auth.js'

const validate = (v) => ({
  email: validateEmail(v.email),
  password: required(v.password, 'Password is required'),
})

export default function LoginEmailPage() {
  const navigate = useNavigate()
  const { values, errors, setValue, setAll, setErrors, check } = useForm({ email: '', password: '' }, validate)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!check()) return
    const account = demoAccounts.find((a) => a.email === values.email && a.password === values.password)
    if (account) navigate(account.to)
    else setErrors({ password: 'Invalid email or password. Use one of the demo accounts below.' })
  }

  return (
    <AuthLayout footer={false}>
      <div className="w-full">
        <AuthCard as="form" onSubmit={handleSubmit} noValidate className="lg:p-12! md:p-8!">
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
        <DemoAccounts
          selected={values.email}
          onSelect={(a) => setAll({ email: a.email, password: a.password })}
        />
      </div>
    </AuthLayout>
  )
}

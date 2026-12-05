import { useNavigate } from 'react-router-dom'
import AuthLayout from '@/components/auth/AuthLayout.jsx'
import AuthCard from '@/components/auth/AuthCard.jsx'
import AuthButton from '@/components/auth/AuthButton.jsx'
import TextField from '@/components/auth/TextField.jsx'
import useForm from '@/components/auth/useForm.js'
import { validateConfirm, validatePassword } from '@/components/auth/validators.js'

const validate = (v) => ({
  password: validatePassword(v.password),
  confirm: validateConfirm(v.confirm, v.password),
})

export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const { values, errors, setValue, check } = useForm({ password: '', confirm: '' }, validate)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (check()) navigate('/password-success')
  }

  return (
    <AuthLayout>
      <AuthCard as="form" onSubmit={handleSubmit} noValidate>
        <h1 className="text-xl md:text-3xl">Reset Your Password</h1>
        <div className="w-full space-y-3 py-3 pt-5">
          <TextField label="New Password" type="password" value={values.password} onChange={setValue('password')} error={errors.password} autoComplete="new-password" />
          <TextField label="Confirm Password" type="password" value={values.confirm} onChange={setValue('confirm')} error={errors.confirm} autoComplete="new-password" />
          <AuthButton>Reset Password</AuthButton>
        </div>
      </AuthCard>
    </AuthLayout>
  )
}

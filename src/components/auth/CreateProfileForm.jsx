import { useNavigate } from 'react-router-dom'
import AuthCard from './AuthCard.jsx'
import AuthButton from './AuthButton.jsx'
import TextField from './TextField.jsx'
import PhoneField from './PhoneField.jsx'
import useForm from './useForm.js'
import { required } from './validators.js'

const initialValues = { name: '', ic: '', phoneCode: '', phone: '', postcode: '' }

const validate = (v, nameLabel) => ({
  name: required(v.name, `${nameLabel} is required`),
  ic: required(v.ic, 'IC number is required'),
  phone: required(v.phone, 'Phone number is required'),
  postcode: required(v.postcode, 'Postcode is required'),
})

// Shared "create <role> account" form (parent, student and tutor only differ in title, name label and avatar).
export default function CreateProfileForm({ title, nameLabel, nextTo, avatar }) {
  const navigate = useNavigate()
  const { values, errors, setValue, check } = useForm(initialValues, (v) => validate(v, nameLabel))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (check()) navigate(nextTo, { state: { name: values.name } })
  }

  return (
    <AuthCard as="form" onSubmit={handleSubmit} noValidate>
      <h1 className="text-xl md:text-3xl">{title}</h1>
      {avatar}
      <div className="w-full space-y-3 py-3 pt-5">
        <TextField label={nameLabel} value={values.name} onChange={setValue('name')} error={errors.name} />
        <TextField label="IC Number" value={values.ic} onChange={setValue('ic')} error={errors.ic} />
        <PhoneField
          code={values.phoneCode}
          number={values.phone}
          onCodeChange={setValue('phoneCode')}
          onNumberChange={setValue('phone')}
          error={errors.phone}
        />
        <TextField label="Postcode" value={values.postcode} onChange={setValue('postcode')} error={errors.postcode} />
        <AuthButton>Create</AuthButton>
      </div>
    </AuthCard>
  )
}

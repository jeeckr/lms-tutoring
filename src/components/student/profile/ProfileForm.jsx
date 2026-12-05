import { useRef, useState } from 'react'
import SectionTitle from '../SectionTitle.jsx'
import { postcodeOptions, studentProfile } from '@/data/student.js'

const fieldClass =
  'bg-gray-1000 border border-gray-950 text-gray-75 placeholder:text-gray-500 rounded-[14px] w-full px-4 py-3'

function Field({ id, label, className = 'col-span-12 lg:col-span-6', children }) {
  return (
    <div className={className}>
      <div className="w-full">
        <label htmlFor={id} className="block text-[15px] font-medium text-gray-200 mb-1">{label}</label>
        {children}
      </div>
    </div>
  )
}

function SelectField({ id, label, value, options, onChange }) {
  return (
    <Field id={id} label={label}>
      <div className="relative">
        <select id={id} value={value} onChange={onChange} className={`appearance-none pr-10 ${fieldClass}`}>
          <option value="">Choose</option>
          {options.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute right-5 top-1/2 transform -translate-y-1/2 text-white">
          <img src="/assets/icons/angle-down.svg" alt="" />
        </div>
      </div>
    </Field>
  )
}

export default function ProfileForm() {
  const [form, setForm] = useState({ ...studentProfile, password: '' })
  const [saved, setSaved] = useState(false)
  const [photo, setPhoto] = useState(null)
  const fileRef = useRef(null)
  const update = (key) => (e) => {
    setSaved(false)
    setForm((current) => ({ ...current, [key]: e.target.value }))
  }

  return (
    <div className="w-full pt-10 pb-10">
      <SectionTitle icon="/assets/icons/student.svg">Basic Profile</SectionTitle>
      <form
        className="grid grid-cols-12 gap-5"
        onSubmit={(e) => {
          e.preventDefault()
          setSaved(true)
        }}
      >
        <div className="col-span-12 lg:col-span-2">
          <div className="flex flex-col gap-3 items-center">
            <div className="bg-gray-50 rounded-full size-[138px] shrink-0 overflow-hidden flex items-center justify-center">
              {photo ? (
                <img src={photo} alt="Student avatar" className="size-full object-cover" />
              ) : (
                <img src="/assets/icons/student-black.svg" alt="Student avatar" className="size-15 text-black" />
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) setPhoto(URL.createObjectURL(file))
              }}
            />
            <button
              type="button"
              aria-label="Edit photo"
              onClick={() => fileRef.current?.click()}
              className="bg-gray-50 hover:bg-gray-200 rounded-full size-[31px] shrink-0 flex items-center justify-center cursor-pointer"
            >
              <img src="/assets/icons/pencil.svg" alt="" className="size-4 text-black" />
            </button>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-10">
          <div className="grid grid-cols-12 gap-y-6 lg:gap-x-10">
            <Field id="full-name" label="Full Name" className="col-span-12">
              <input id="full-name" type="text" value={form.fullName} onChange={update('fullName')} className={fieldClass} placeholder="Full Name" />
            </Field>
            <Field id="nric" label="NRIC">
              <input id="nric" type="text" inputMode="numeric" maxLength={12} value={form.nric} onChange={update('nric')} className={fieldClass} placeholder="NRIC" />
            </Field>
            <Field id="email" label="Email Address">
              <input id="email" type="email" value={form.email} onChange={update('email')} className={fieldClass} placeholder="Email Address" />
            </Field>
            <SelectField id="postcode" label="Postcode" value={form.postcode} options={postcodeOptions} onChange={update('postcode')} />
            <Field id="password" label="Password">
              <input id="password" type="password" value={form.password} onChange={update('password')} className={fieldClass} placeholder="Password" />
            </Field>
            <SelectField id="language" label="Preferred language" value={form.language} options={['English', 'Bahasa Malaysia']} onChange={update('language')} />
            <div className="col-span-12 lg:col-span-6 flex items-end">
              <button type="submit" className="bg-gray-50 hover:bg-gray-200 rounded-full text-sm px-8 py-3 w-full lg:w-auto cursor-pointer">
                <span className="text-black text-[16px] font-semibold">{saved ? 'Saved' : 'Save Change'}</span>
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

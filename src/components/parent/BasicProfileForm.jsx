import { useId, useState } from 'react'
import SectionHeading from './SectionHeading.jsx'
import { languages, parentProfile } from '@/data/parent.js'

const inputClass = 'w-full text-white bg-gray-700 rounded-md p-3 mt-1'

function Field({ label, className = '', children }) {
  const id = useId()
  return (
    <div className={`w-full text-left ${className}`}>
      <label htmlFor={id} className="text-sm text-zinc-400 pb-2">{label}</label>
      {children(id)}
    </div>
  )
}

export default function BasicProfileForm() {
  const [form, setForm] = useState({
    fullName: parentProfile.fullName,
    nric: parentProfile.nric,
    email: parentProfile.email,
    postcode: parentProfile.postcode,
    password: parentProfile.password,
    language: parentProfile.language,
  })
  const [saved, setSaved] = useState(false)

  const bind = (name) => ({
    value: form[name],
    onChange: (e) => {
      setForm((prev) => ({ ...prev, [name]: e.target.value }))
      setSaved(false)
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSaved(true)
  }

  return (
    <form onSubmit={handleSubmit} className="pt-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <SectionHeading>Basic Profile</SectionHeading>
        <div className="w-full md:col-span-3">
          <p className="text-sm text-zinc-500">Account Created: {parentProfile.createdAt}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="w-full flex justify-center pt-10 md:py-5">
          <div className="w-20 h-20 md:w-32 md:h-32 flex justify-center items-center bg-white rounded-full">
            <img src="/assets/icons/user-black.svg" alt="Parent avatar" className="w-6 md:w-10" />
          </div>
        </div>
        <div className="w-full md:col-span-3 grid md:grid-cols-2 gap-5 md:py-5">
          <Field label="Full Name" className="md:col-span-2">
            {(id) => <input id={id} type="text" className={inputClass} {...bind('fullName')} />}
          </Field>
          <Field label="NRIC">
            {(id) => <input id={id} type="text" className={inputClass} {...bind('nric')} />}
          </Field>
          <Field label="Email Address">
            {(id) => <input id={id} type="email" className={inputClass} {...bind('email')} />}
          </Field>
          <Field label="Postcode">
            {(id) => <input id={id} type="text" className={inputClass} {...bind('postcode')} />}
          </Field>
          <Field label="Password">
            {(id) => <input id={id} type="password" autoComplete="new-password" className={inputClass} {...bind('password')} />}
          </Field>
          <Field label="Preferred Language">
            {(id) => (
              <select id={id} className="w-full text-white bg-gray-700 text-sm rounded-md px-3 py-3.5 mt-1" {...bind('language')}>
                <option value="">-- Select language</option>
                {languages.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            )}
          </Field>
          <div className="w-full flex items-center gap-3 pt-4">
            <button
              type="submit"
              className="w-auto inline-flex justify-center items-center space-x-2 text-sm bg-white text-black border border-zinc-300 rounded-full px-10 py-3 cursor-pointer transition hover:bg-zinc-200"
            >
              <span>Save Change</span>
            </button>
            {saved && <span className="text-sm text-zinc-400" role="status">Saved</span>}
          </div>
        </div>
      </div>
    </form>
  )
}

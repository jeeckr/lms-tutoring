import { useId } from 'react'

export const labelClass = 'block mb-2 text-[15px] font-medium text-gray-200 mb-1'
export const inputClass =
  'appearance-none bg-gray-1000 border border-gray-950 text-gray-75 placeholder:text-gray-500 rounded-[14px] w-full px-4 py-3'

// Options can be plain strings or { value, label }.
const normalize = (option) => (typeof option === 'string' ? { value: option, label: option } : option)

export function InputField({ label, value, onChange, type = 'text', className = '', ...rest }) {
  const id = useId()
  return (
    <div className="w-full">
      <label htmlFor={id} className={labelClass}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClass} ${className}`}
        {...rest}
      />
    </div>
  )
}

export function SelectField({ label, value, onChange, options, placeholder, className = '' }) {
  const id = useId()
  return (
    <div className="w-full">
      {label && <label htmlFor={id} className={labelClass}>{label}</label>}
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`appearance-none pr-10 bg-gray-1000 border border-gray-950 text-gray-75 placeholder:text-gray-500 rounded-[14px] w-full px-4 py-3 ${className}`}
        >
          <option value="">{placeholder}</option>
          {options.map(normalize).map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute right-5 top-1/2 transform -translate-y-1/2 text-white">
          <img src="/assets/icons/angle-down.svg" alt="" />
        </div>
      </div>
    </div>
  )
}

// Returns an onChange helper bound to a state setter holding an object: set('key')(value).
export const fieldSetter = (setValues) => (key) => (value) => setValues((prev) => ({ ...prev, [key]: value }))

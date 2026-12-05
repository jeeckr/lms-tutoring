import { useId } from 'react'

// Label + dark input used on every auth form. Shows `error` below the field.
export default function TextField({ label, type = 'text', value, onChange, error, ...rest }) {
  const id = useId()
  return (
    <div className="w-full text-left">
      <label htmlFor={id} className="text-sm text-zinc-500 pb-2">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        className="w-full text-white bg-gray-700 rounded-md p-3 mt-1"
        {...rest}
      />
      {error && <p className="text-xs text-red-100 mt-1">{error}</p>}
    </div>
  )
}

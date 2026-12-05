import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '@/components/ui/Button.jsx'
import Icon from '@/components/ui/Icon.jsx'
import BackHeader from './BackHeader.jsx'
import PageHeading from './PageHeading.jsx'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const INPUT =
  'w-full bg-[#0F1012] border border-[#181A1C] rounded-[12px] px-4 py-3 text-gray-100 placeholder:text-[#A6A1A1] focus:outline-hidden disabled:bg-[#777777] disabled:text-[#2A2828]'

function formatDate(iso) {
  const [y, m, d] = (iso ?? '').split('-').map(Number)
  if (!y || !m || !d) return ''
  return `${String(d).padStart(2, '0')} ${MONTHS[m - 1]} ${y}`
}

function SelectInput({ id, value, options, placeholder, disabled, onChange }) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className={`${INPUT} appearance-none pr-10`}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <Icon icon="majesticons:chevron-down" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" width={18} />
    </div>
  )
}

function DateInput({ id, value, onChange }) {
  return (
    <div className="relative">
      <input
        id={id}
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[#0F1012] border border-[#181A1C] rounded-[12px] px-4 py-3 text-transparent caret-transparent focus:outline-hidden"
      />
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-100">{formatDate(value)}</span>
    </div>
  )
}

function TimeInput({ id, value, period, onChange, onPeriodChange }) {
  return (
    <div className="flex items-center bg-[#0F1012] border border-[#181A1C] rounded-[12px] px-2 py-1">
      <select
        aria-label="AM or PM"
        value={period}
        onChange={(e) => onPeriodChange(e.target.value)}
        className="bg-transparent text-gray-100 px-2 py-2 rounded-[10px] focus:outline-hidden"
      >
        <option>AM</option>
        <option>PM</option>
      </select>
      <input
        id={id}
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 bg-transparent border-0 px-2 py-2 text-gray-100 focus:outline-hidden"
      />
    </div>
  )
}

function FieldControl({ field, values, setValue }) {
  const id = `field-${field.name}`
  const value = values[field.name] ?? ''
  switch (field.type) {
    case 'select':
      return (
        <SelectInput
          id={id}
          value={value}
          options={field.options}
          placeholder={field.placeholder}
          disabled={field.disabled}
          onChange={(v) => setValue(field.name, v)}
        />
      )
    case 'date':
      return <DateInput id={id} value={value} onChange={(v) => setValue(field.name, v)} />
    case 'time':
      return (
        <TimeInput
          id={id}
          value={value}
          period={values[field.periodName] ?? 'AM'}
          onChange={(v) => setValue(field.name, v)}
          onPeriodChange={(v) => setValue(field.periodName, v)}
        />
      )
    default:
      return (
        <input
          id={id}
          type={field.type ?? 'text'}
          value={value}
          placeholder={field.placeholder ?? field.label}
          disabled={field.disabled}
          onChange={(e) => setValue(field.name, e.target.value)}
          className={INPUT}
        />
      )
  }
}

// Page with a back header and a two-column form. `fields` is a config array:
// { name, label, type: text|email|select|date|time, options?, placeholder?, disabled?, half? }.
// Submitting just returns to `backTo` (the demo has no backend).
export default function EntityForm({ heading, title, backTo, fields, initialValues, submitLabel }) {
  const navigate = useNavigate()
  const [values, setValues] = useState(initialValues)
  const setValue = (name, value) => setValues((prev) => ({ ...prev, [name]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate(backTo)
  }

  return (
    <>
      <PageHeading title={heading}>
        <BackHeader to={backTo} title={title} />
      </PageHeading>
      <div className="space-y-10">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {fields.map((field) => (
            <div
              key={field.name}
              className={`col-span-12 ${field.half ? 'lg:col-span-3' : 'lg:col-span-6'} space-y-2`}
            >
              <label htmlFor={`field-${field.name}`} className="text-md text-gray-250">
                {field.label}
              </label>
              <FieldControl field={field} values={values} setValue={setValue} />
            </div>
          ))}
          <div className="col-span-12 pt-4">
            <Button type="submit" className="w-full">
              {submitLabel}
            </Button>
          </div>
        </form>
      </div>
    </>
  )
}

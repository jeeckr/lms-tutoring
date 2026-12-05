import { months, years } from '@/data/parent.js'

function Select({ label, value, onChange, options }) {
  return (
    <label className="flex items-center space-x-3">
      <span className="text-sm text-zinc-500">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="bg-black text-sm rounded-md p-3 cursor-pointer">
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  )
}

export default function PeriodFilter({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Select label="Year" value={value.year} onChange={(year) => onChange({ ...value, year })} options={years} />
      <Select label="Month" value={value.month} onChange={(month) => onChange({ ...value, month })} options={months} />
    </div>
  )
}
